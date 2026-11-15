import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const projectTypes = ['Лендинг', 'Сайт', 'Интернет-магазин', 'Доработка', 'Другое'];
const projectStages = ['Есть макет', 'Есть идея', 'Нужен дизайн'];
const startTimes = ['В ближайшее время', 'В течение месяца', 'Пока обсуждаю'];

function ChoiceGroup({ label, options, value, onChange }) {
  return <fieldset className="form-choice-group">
    <legend>{label}</legend>
    <div className="form-choice-list">
      {options.map(option => <button
        className={`form-choice${value === option ? ' is-selected' : ''}`}
        type="button"
        key={option}
        aria-pressed={value === option}
        onClick={() => onChange(value === option ? '' : option)}
      >{option}</button>)}
    </div>
  </fieldset>;
}

export default function ContactForm({ t }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: '',
    stage: '',
    message: '',
    startTime: ''
  });
  const update = event => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  };
  function submit(e) {
    e.preventDefault();
    const details = [
      `Имя: ${form.name}`,
      `Email: ${form.email}`,
      form.projectType && `Тип проекта: ${form.projectType}`,
      form.stage && `Этап: ${form.stage}`,
      `Описание: ${form.message}`,
      form.startTime && `Когда начать: ${form.startTime}`
    ].filter(Boolean);
    const text = `Здравствуйте! Хочу обсудить проект.\n\n${details.join('\n')}`;
    const url = `https://t.me/kupowwa?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>{t.name}<input name="name" value={form.name} onChange={update} placeholder="Marina / Alex" required /></label>
    <label>{t.email}<input name="email" type="email" value={form.email} onChange={update} placeholder="hello@example.com" required /></label>
    <ChoiceGroup label="Что нужно сделать?" options={projectTypes} value={form.projectType} onChange={value => setForm(current => ({ ...current, projectType: value }))} />
    <ChoiceGroup label="На каком этапе проект?" options={projectStages} value={form.stage} onChange={value => setForm(current => ({ ...current, stage: value }))} />
    <label>{t.message}<textarea name="message" value={form.message} onChange={update} placeholder="Пара слов о вашей идее..." rows="3" required /></label>
    <ChoiceGroup label="Когда планируете начать?" options={startTimes} value={form.startTime} onChange={value => setForm(current => ({ ...current, startTime: value }))} />
    <button className="button button-primary form-submit" type="submit">{t.send}<ArrowUpRight size={17}/></button>
    <p className="form-hint">{t.formHint}</p>
  </form>;
}
