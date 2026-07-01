'use client';

import { useState } from 'react';
import { NEWSLETTER } from '@/lib/content';

export default function NewsletterSignup({ variant = 'light' }) {
  const [status, setStatus] = useState('idle'); // idle | submitting | done | error
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '' });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'newsletter', ...form }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const onDark = variant === 'dark';
  const labelClass = onDark ? 'sr-only' : 'form-label';
  const inputBase = onDark
    ? 'w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30'
    : 'form-input';

  if (status === 'done') {
    return (
      <div className={onDark ? 'text-white' : 'text-plum'}>
        <p className="font-heading text-xl font-semibold">Thank you for subscribing! 💌</p>
        <p className={onDark ? 'text-white/80 mt-1' : 'text-muted mt-1'}>
          You’ll hear from us with stories, events, and ways to help.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label htmlFor="nl-fn" className={labelClass}>First Name</label>
        <input id="nl-fn" name="firstName" required value={form.firstName} onChange={onChange} placeholder="First name" className={inputBase} />
      </div>
      <div>
        <label htmlFor="nl-ln" className={labelClass}>Last Name</label>
        <input id="nl-ln" name="lastName" required value={form.lastName} onChange={onChange} placeholder="Last name" className={inputBase} />
      </div>
      <div>
        <label htmlFor="nl-ph" className={labelClass}>Phone</label>
        <input id="nl-ph" name="phone" value={form.phone} onChange={onChange} placeholder="Phone (optional)" className={inputBase} />
      </div>
      <div>
        <label htmlFor="nl-em" className={labelClass}>Email</label>
        <input id="nl-em" name="email" type="email" required value={form.email} onChange={onChange} placeholder="Email address" className={inputBase} />
      </div>
      <div className="sm:col-span-2 flex items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={onDark ? 'btn-pink disabled:opacity-70' : 'btn-primary disabled:opacity-70'}
        >
          {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
        </button>
        {status === 'error' && (
          <span className={onDark ? 'text-pink-soft text-sm' : 'text-pink-dark text-sm'}>
            Something went wrong — please try again.
          </span>
        )}
      </div>
    </form>
  );
}
