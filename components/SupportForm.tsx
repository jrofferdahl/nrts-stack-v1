'use client';

import { FormEvent, useMemo, useState } from 'react';

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  station: string;
  market: string;
  subject: string;
  message: string;
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';
};

const initialState: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  station: '',
  market: '',
  subject: '',
  message: '',
  priority: 'NORMAL'
};

export function SupportForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const isValid = useMemo(() => {
    return (
      form.name.trim().length >= 2 &&
      form.email.includes('@') &&
      form.subject.trim().length >= 3 &&
      form.message.trim().length >= 10
    );
  }, [form]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/request-support', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...form, source: 'website' })
      });

      const data = (await response.json()) as { ok?: boolean; error?: string; requestId?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Unable to submit your request right now.');
      }

      setForm(initialState);
      setSuccess(`Your request has been submitted. Reference ID: ${data.requestId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit your request right now.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="support-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid two-up">
        <label>
          <span>Name *</span>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" required />
        </label>

        <label>
          <span>Company / Group</span>
          <input value={form.company} onChange={(e) => update('company', e.target.value)} autoComplete="organization" />
        </label>
      </div>

      <div className="form-grid two-up">
        <label>
          <span>Email *</span>
          <input value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" required />
        </label>

        <label>
          <span>Phone</span>
          <input value={form.phone} onChange={(e) => update('phone', e.target.value)} autoComplete="tel" />
        </label>
      </div>

      <div className="form-grid two-up">
        <label>
          <span>Station / Call Sign</span>
          <input value={form.station} onChange={(e) => update('station', e.target.value)} />
        </label>

        <label>
          <span>Market</span>
          <input value={form.market} onChange={(e) => update('market', e.target.value)} />
        </label>
      </div>

      <div className="form-grid two-up">
        <label>
          <span>Subject *</span>
          <input value={form.subject} onChange={(e) => update('subject', e.target.value)} required />
        </label>

        <label>
          <span>Priority</span>
          <select value={form.priority} onChange={(e) => update('priority', e.target.value as FormState['priority'])}>
            <option value="LOW">Low</option>
            <option value="NORMAL">Normal</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </label>
      </div>

      <label>
        <span>Issue Detail *</span>
        <textarea value={form.message} onChange={(e) => update('message', e.target.value)} rows={8} required />
      </label>

      {error ? <div className="form-alert error">{error}</div> : null}
      {success ? <div className="form-alert success">{success}</div> : null}

      <button className="button primary" type="submit" disabled={isSubmitting || !isValid}>
        {isSubmitting ? 'Submitting…' : 'Submit Support Request'}
      </button>
    </form>
  );
}
