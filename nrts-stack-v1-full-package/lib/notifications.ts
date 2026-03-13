import { SupportRequestInput } from '@/lib/validators';

export function buildSupportNotificationHtml(data: SupportRequestInput, requestId: string) {
  const rows = [
    ['Request ID', requestId],
    ['Name', data.name],
    ['Company', data.company || '—'],
    ['Email', data.email],
    ['Phone', data.phone || '—'],
    ['Station', data.station || '—'],
    ['Market', data.market || '—'],
    ['Subject', data.subject],
    ['Priority', data.priority],
    ['Source', data.source]
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 10px;border:1px solid #d8dfef;font-weight:600;background:#f5f8ff;vertical-align:top;">${label}</td>
          <td style="padding:8px 10px;border:1px solid #d8dfef;vertical-align:top;">${String(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#111827;line-height:1.5;">
      <h2 style="margin:0 0 12px;">New NRTS Support Request</h2>
      <p style="margin:0 0 16px;">A new support request was submitted from the NRTS website.</p>
      <table style="border-collapse:collapse;width:100%;max-width:760px;margin:0 0 18px;">${rowsHtml}</table>
      <h3 style="margin:0 0 8px;">Request Detail</h3>
      <div style="padding:14px 16px;border:1px solid #d8dfef;background:#ffffff;white-space:pre-wrap;">${data.message}</div>
    </div>`;
}

export function buildSupportNotificationText(data: SupportRequestInput, requestId: string) {
  return [
    'New NRTS Support Request',
    '',
    `Request ID: ${requestId}`,
    `Name: ${data.name}`,
    `Company: ${data.company || '—'}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || '—'}`,
    `Station: ${data.station || '—'}`,
    `Market: ${data.market || '—'}`,
    `Subject: ${data.subject}`,
    `Priority: ${data.priority}`,
    `Source: ${data.source}`,
    '',
    'Request Detail:',
    data.message
  ].join('\n');
}
