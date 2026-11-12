import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ContactForm({ t }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const update = event => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  };
  function submit(e) {
    e.preventDefault();
    const text = `Здравствуйте! Меня зовут ${form.name}.\nEmail: ${form.email}\nПроект: ${form.message}`;
    const url = `https://t.me/share/url?text=${encodeURIComponent(text)}`;
window.open(url, '_blank', 'noopener,noreferrer');
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>{t.name}<input name="name" value={form.name} onChange={update} placeholder="Marina / Alex" required /></label>
    <label>{t.email}<input name="email" type="email" value={form.email} onChange={update} placeholder="hello@example.com" required /></label>
    <label>{t.message}<textarea name="message" value={form.message} onChange={update} placeholder="A few words about your idea..." rows="3" required /></label>
    <button className="button button-primary form-submit" type="submit">{t.send}<ArrowUpRight size={17}/></button>
    <p className="form-hint">{t.formHint}</p>
  </form>;
}
