'use client';

import { useState } from 'react';

const STATES = ['Pennsylvania', 'New Jersey', 'Delaware', 'Maryland', 'New York', 'Other'];

const initial = {
  firstName: '', lastName: '', email: '', phone: '',
  subscribe: 'Yes', city: '', state: '', over18: 'Yes',
};

export default function VolunteerForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle');

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'volunteer', ...form }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.ok ? 'done' : 'error');
    } catch { setStatus('error'); }
  };

  if (status === 'done') {
    return (
      <div className="rounded-2xl bg-pink-blush p-8 text-center">
        <p className="font-heading text-2xl font-semibold text-plum">Thank you for volunteering! 🌸</p>
        <p className="mt-2 text-muted">We’ll be in touch about ways you can help mothers and children in our community.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="v-fn" className="form-label">First Name *</label>
          <input id="v-fn" name="firstName" required value={form.firstName} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="v-ln" className="form-label">Last Name *</label>
          <input id="v-ln" name="lastName" required value={form.lastName} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="v-em" className="form-label">Email Address *</label>
          <input id="v-em" name="email" type="email" required value={form.email} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="v-ph" className="form-label">Phone Number</label>
          <input id="v-ph" name="phone" value={form.phone} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="v-city" className="form-label">City *</label>
          <input id="v-city" name="city" required value={form.city} onChange={onChange} className="form-input" />
        </div>
        <div>
          <label htmlFor="v-state" className="form-label">State *</label>
          <select id="v-state" name="state" required value={form.state} onChange={onChange} className="form-input">
            <option value="">Select a state</option>
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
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
        <span className="form-label">Are you over 18? *</span>
        <div className="flex gap-6 pt-1">
          {['Yes', 'No'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm text-ink/80">
              <input type="radio" name="over18" value={opt} checked={form.over18 === opt} onChange={onChange} className="text-plum focus:ring-plum" />
              {opt}
            </label>
          ))}
        </div>
      </div>

      {status === 'error' && <p className="text-sm text-pink-dark">Something went wrong — please try again.</p>}

      <button type="submit" disabled={status === 'submitting'} className="btn-primary disabled:opacity-70">
        {status === 'submitting' ? 'Sending…' : 'Submit'}
      </button>
    </form>
  );
}
