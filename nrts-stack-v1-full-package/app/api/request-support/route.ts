import { NextResponse } from 'next/server';
import { supportRequestSchema } from '@/lib/validators';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { resend } from '@/lib/resend';
import { buildSupportNotificationHtml, buildSupportNotificationText } from '@/lib/notifications';

export const runtime = 'nodejs';

type SupabaseInsertRow = {
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  station: string | null;
  market: string | null;
  subject: string;
  message: string;
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';
  status: string;
  source: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = supportRequestSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || 'Invalid request.';
      return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
    }

    const payload = parsed.data;
    const insertRow: SupabaseInsertRow = {
      name: payload.name,
      company: payload.company || null,
      email: payload.email,
      phone: payload.phone || null,
      station: payload.station || null,
      market: payload.market || null,
      subject: payload.subject,
      message: payload.message,
      priority: payload.priority,
      status: 'NEW',
      source: payload.source
    };

    const { data, error } = await supabaseAdmin
      .from('support_requests')
      .insert(insertRow)
      .select('id')
      .single();

    if (error || !data) {
      console.error('Supabase insert failed:', error);
      return NextResponse.json(
        { ok: false, error: 'Unable to save the support request right now.' },
        { status: 500 }
      );
    }

    const requestId = String(data.id);
    const to = process.env.SUPPORT_NOTIFICATION_EMAIL || 'support@obsisupport.com';
    const cc = process.env.OPTIONAL_INTERNAL_CC || undefined;
    const from = process.env.RESEND_FROM;

    if (!from) {
      console.error('Missing RESEND_FROM environment variable.');
      return NextResponse.json(
        {
          ok: false,
          error: 'Support request saved, but email sending is not configured. Add RESEND_FROM.'
        },
        { status: 500 }
      );
    }

    await resend.emails.send({
      from,
      to,
      cc,
      replyTo: payload.email,
      subject: `[NRTS] ${payload.priority} Support Request — ${payload.subject}`,
      text: buildSupportNotificationText(payload, requestId),
      html: buildSupportNotificationHtml(payload, requestId)
    });

    return NextResponse.json({ ok: true, requestId });
  } catch (error) {
    console.error('Request support API error:', error);
    return NextResponse.json(
      { ok: false, error: 'Unexpected server error while submitting support request.' },
      { status: 500 }
    );
  }
}
