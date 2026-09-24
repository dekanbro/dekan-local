'use client';

import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error('Unable to send');
      form.reset();
      setStatus('sent');
    } catch { setStatus('error'); }
  }
  return <section id="contact" className="directory-section contact-section" aria-labelledby="contact-title">
    <div className="section-meta">03 / Contact</div>
    <h2 id="contact-title">Let’s talk about your business</h2>
    <p className="section-description">Tell me what you’re trying to improve — your website, a process that feels clunky, or a task that keeps taking too much time. We can start with a message or meet for coffee in Chaffee County.</p>
    <form className="contact-form" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label className="contact-message">What are you trying to improve?<textarea name="message" rows={5} required maxLength={5000} placeholder="Tell me a little about your business and what you’d like to make easier." /></label>
      <div className="contact-trap" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send a message'} <span aria-hidden="true">↗</span></button>
      <p className="contact-status" role="status">{status === 'sent' ? 'Thanks! Your message is on its way to my inbox.' : status === 'error' ? 'That didn’t go through. Please try again or email me directly below.' : ''}</p>
    </form>
    <p className="contact-direct">Prefer email? <a href="mailto:dekan@raidguild.org">dekan@raidguild.org</a><span className="contact-social">Or connect on <a href="https://www.linkedin.com/in/dekan-brown-b96a443b3/" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="https://x.com/DekanBro" target="_blank" rel="noopener noreferrer">X</a></span></p>
  </section>;
}
