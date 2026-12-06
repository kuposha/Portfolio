import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

function ChoiceGroup({ label, options, value, onChange }) {
  return (
    <fieldset className="form-choice-group">
      <legend>{label}</legend>
      <div className="form-choice-list">
        {options.map((option, index) => (
          <button type="button" key={index}
            className={value === index ? 'form-choice is-selected' : 'form-choice'}
            aria-pressed={value === index}
            onClick={() => onChange(value === index ? null : index)}>
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function ContactForm({ t }) {
  const [form, setForm] = useState({
    name: '', email: '', message: '', projectType: null, stage: null, startTime: null
  });
  function setChoice(name, value) {
    setForm(current => ({ ...current, [name]: value }));
  }

  function update(event) {
    setChoice(event.target.name, event.target.value);
  }

  function submit(event) {
    event.preventDefault();
    const values = [form.name, form.email, t.projectTypes[form.projectType], t.projectStages[form.stage],
      form.message, t.startTimes[form.startTime]];
    const details = values
      .map((value, index) => value ? t.messageFields[index] + ': ' + value : '')
      .filter(Boolean);
    const text = t.messageGreeting + '\n\n' + details.join('\n');
    window.open('https://t.me/kupowwa?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>{t.name}<input name="name" value={form.name} onChange={update} placeholder="Marina / Alex" required /></label>
      <label>{t.email}<input name="email" type="email" value={form.email} onChange={update} placeholder="hello@example.com" required /></label>
      <label>{t.message}<textarea name="message" value={form.message} onChange={update} placeholder={t.formPlaceholder} rows="3" required /></label>
      <details className="form-extra">
        <summary>{t.formExtra}</summary>
        <div className="form-extra-content">
          <ChoiceGroup label={t.formTypeLabel} options={t.projectTypes} value={form.projectType} onChange={value => setChoice('projectType', value)} />
          <ChoiceGroup label={t.formStageLabel} options={t.projectStages} value={form.stage} onChange={value => setChoice('stage', value)} />
          <ChoiceGroup label={t.formStartLabel} options={t.startTimes} value={form.startTime} onChange={value => setChoice('startTime', value)} />
        </div>
      </details>
      <button className="button button-primary form-submit" type="submit">{t.send}<ArrowUpRight size={17} /></button>
      <p className="form-hint">{t.formHint}</p>
    </form>
  );
}
