'use client';

import { useState } from 'react';

const initial = {
  firstName: '', lastName: '', email: '', phone: '',
  subscribe: 'Yes', message: '', smsConsent: false, callConsent: false,
};

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle');

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'contact', ...form }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.ok ? 'done' : 'error');
    } catch { setStatus('error'); }
  };

  if (status === 'done') {
    return (
      <div className="rounded-2xl bg-pink-blush p-8 text-center">
        <p className="font-heading text-2xl font-semibold text-plum">Thank you for reaching out! 💌</p>
        <p className="mt-2 text-muted">Someone from our team will get back to you as soon as possible.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-fn" className="form-label">First Name *</label>
          <input id="c-fn" name="firstName" required value={form.firstName} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="c-ln" className="form-label">Last Name *</label>
          <input id="c-ln" name="lastName" required value={form.lastName} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="c-em" className="form-label">Email Address *</label>
          <input id="c-em" name="email" type="email" required value={form.email} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="c-ph" className="form-label">Phone Number</label>
          <input id="c-ph" name="phone" value={form.phone} onChange={onChange} className="form-input" />
        </div>
      </div>

      <div>
        <span className="form-label">Would you like to subscribe to updates? *</span>
        <div className="flex gap-6 pt-1">
          {['Yes', 'No'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm text-ink/80">
              <input type="radio" name="subscribe" value={opt} checked={form.subscribe === opt} onChange={onChange} className="text-plum focus:ring-plum" />
              {opt === 'Yes' ? 'Yes — please subscribe me' : 'No thanks'}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="c-msg" className="form-label">Message *</label>
        <textarea id="c-msg" name="message" required rows={5} value={form.message} onChange={onChange} className="form-input" />
      </div>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="smsConsent" checked={form.smsConsent} onChange={onChange} className="mt-1 rounded text-plum focus:ring-plum" />
        <span>I agree to receive automated text/SMS messages from Mommy Haven regarding updates, announcements, and special alerts. Message and data rates may apply. Reply STOP to unsubscribe.</span>
      </label>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="callConsent" checked={form.callConsent} onChange={onChange} className="mt-1 rounded text-plum focus:ring-plum" />
        <span>I agree to receive automated voice call messages from Mommy Haven regarding updates, announcements, and special alerts. Message and data rates may apply.</span>
      </label>

      {status === 'error' && <p className="text-sm text-pink-dark">Something went wrong — please try again.</p>}

      <button type="submit" disabled={status === 'submitting'} className="btn-primary disabled:opacity-70">
        {status === 'submitting' ? 'Sending…' : 'Submit'}
      </button>
    </form>
  );
}
