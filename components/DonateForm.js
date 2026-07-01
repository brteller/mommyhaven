'use client';

import { useState } from 'react';

export default function DonateForm({ amounts = [25, 50, 100, 250, 500], frequencies = ['One-Time', 'Monthly', 'Yearly'] }) {
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState('');
  const [frequency, setFrequency] = useState('One-Time');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', anonymous: 'No' });
  const [status, setStatus] = useState('idle');

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const chosenAmount = custom ? Number(custom) : amount;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'donation', amount: chosenAmount, frequency, ...form }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.ok ? 'done' : 'error');
    } catch { setStatus('error'); }
  };

  if (status === 'done') {
    return (
      <div className="rounded-2xl bg-pink-blush p-8 text-center">
        <p className="font-heading text-2xl font-semibold text-plum">Thank you for your generosity! 💗</p>
        <p className="mt-2 text-muted">
          Your intent to give <strong>${chosenAmount} ({frequency})</strong> has been received. A team member will follow up with secure payment details.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Amount */}
      <div>
        <span className="form-label">Choose an amount (USD) *</span>
        <div className="mt-1 flex flex-wrap gap-3">
          {amounts.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => { setAmount(a); setCustom(''); }}
              className={`rounded-full px-6 py-3 font-semibold transition-all ${
                !custom && amount === a ? 'bg-plum text-white shadow-soft' : 'bg-white border border-plum/20 text-plum hover:border-plum'
              }`}
            >
              ${a}
            </button>
          ))}
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">$</span>
            <input
              type="number" min="1" placeholder="Other"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              className="w-32 rounded-full border border-plum/20 bg-white py-3 pl-8 pr-4 focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/20"
            />
          </div>
        </div>
      </div>

      {/* Frequency */}
      <div>
        <span className="form-label">Frequency *</span>
        <div className="mt-1 inline-flex rounded-full bg-white p-1 border border-plum/15">
          {frequencies.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFrequency(f)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                frequency === f ? 'bg-pink text-white' : 'text-plum hover:text-plum-dark'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Personal info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="d-fn" className="form-label">First Name *</label>
          <input id="d-fn" name="firstName" required value={form.firstName} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="d-ln" className="form-label">Last Name *</label>
          <input id="d-ln" name="lastName" required value={form.lastName} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="d-em" className="form-label">Email Address *</label>
          <input id="d-em" name="email" type="email" required value={form.email} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="d-ph" className="form-label">Phone Number</label>
          <input id="d-ph" name="phone" value={form.phone} onChange={onChange} className="form-input" />
        </div>
      </div>

      <div>
        <span className="form-label">Would you like your donation to stay anonymous?</span>
        <div className="flex gap-6 pt-1">
          {['Yes', 'No'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm text-ink/80">
              <input type="radio" name="anonymous" value={opt} checked={form.anonymous === opt} onChange={onChange} className="text-plum focus:ring-plum" />
              {opt}
            </label>
          ))}
        </div>
      </div>

      {status === 'error' && <p className="text-sm text-pink-dark">Something went wrong — please try again.</p>}

      <button type="submit" disabled={status === 'submitting'} className="btn-pink disabled:opacity-70">
        {status === 'submitting' ? 'Processing…' : `Give $${chosenAmount || 0} ${frequency}`}
      </button>
      <p className="text-xs text-muted">
        This form records your intent to give. To enable instant card payments, connect a processor
        (Stripe, PayPal, or Donorbox) — see the README.
      </p>
    </form>
  );
}
