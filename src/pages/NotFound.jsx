
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound({ t }) {
  return (
    <section className="not-found section-shell">
      <p className="overline">404 / PAGE NOT FOUND</p>
      <h1>{t.notFound}</h1>
      <p className="section-intro">
        Кажется, эта страница потерялась в цифровом пространстве.
      </p>
      <Link className="button button-primary" to="/">
        {t.home}
        <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
