import { useState } from 'react';
import type { LibraryItem } from '../types';
import { Icon } from './ui';

export default function LearnTab({ library }: { library: LibraryItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="stack">
      <section className="card card--flat">
        <p className="section-title">Pearl library</p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginTop: 6, color: 'var(--navy-800)' }}>
          Short reads, written plainly
        </h2>
        <p className="muted" style={{ fontSize: '0.9rem', marginTop: 6 }}>
          Six concise briefings that pair with the areas in your check-in.
        </p>
      </section>

      {library.map((item) => {
        const open = openId === item.id;
        return (
          <article className="article" key={item.id}>
            <button
              type="button"
              className="article__button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <div className="row row--between">
                <span className="pill">{item.tag}</span>
                <span className="row" style={{ gap: 8, color: 'var(--muted)', fontSize: '0.78rem' }}>
                  <Icon name="clock" size={14} />
                  {item.minutes} min read
                </span>
              </div>
              <h3 className="article__title">{item.title}</h3>
              <p className="muted" style={{ fontSize: '0.9rem' }}>
                {item.summary}
              </p>
            </button>

            {open ? (
              <div className="article__body">
                {item.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : null}
          </article>
        );
      })}

      <p className="note">
        Sugars Check is an educational prototype. It does not diagnose any condition, and readings logged here are
        not shared with a clinician.
      </p>
    </div>
  );
}
