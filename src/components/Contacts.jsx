import { ArrowUpRight } from 'lucide-react';
import ContactForm from './ContactForm.jsx';

const contacts = [
  { name: 'Email', url: 'https://mail.google.com/mail/?view=cm&fs=1&to=gyrina.mi%40gmail.com' },
  { name: 'Telegram', url: 'https://t.me/kupowwa' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/марина-гурина-7827b644b' },
  { name: 'GitHub', url: 'https://github.com/kuposha' }
];

export default function Contacts({ t }) {
  return (
    <section className="contact-section section-shell section-pad section-transition-glow" id="contacts">
      <div className="section-kicker">{t.formKicker}</div>
      <div className="contact-layout">
        <div className="contact-copy">
          <h2>{t.formTitle}<br />{t.formTitleSecond}</h2>
          <p className="section-intro">{t.formText}</p>
          <div className="contact-links">
            {contacts.map(contact => (
              <a key={contact.name} href={contact.url} target="_blank" rel="noopener noreferrer">
                {contact.name}<ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
        <div className="contact-form-wrap"><ContactForm t={t} /></div>
      </div>
    </section>
  );
}
