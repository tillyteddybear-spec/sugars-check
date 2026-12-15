import { formatDateTime, formatTime } from '../lib/format';
import type { LogEntry, Profile } from '../types';
import { ScoreRing, TrendChart } from './ui';

export default function InsightsTab({ profile, logs }: { profile: Profile; logs: LogEntry[] }) {
  const { assessment } = profile;
  const glucose = logs.filter((entry) => entry.kind === 'glucose' && typeof entry.value === 'number');
  const values = glucose.map((entry) => entry.value as number);

  const average = values.length > 0 ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null;
  const inRange = values.filter((value) => value >= 70 && value <= 180).length;
  const inRangePercent = values.length > 0 ? Math.round((inRange / values.length) * 100) : null;

  const ranked = [...assessment.breakdown].sort((a, b) => b.percent - a.percent);

  return (
    <div className="stack">
      <section className="card card--flat stack">
        <div className="row row--between">
          <div>
            <p className="section-title">Your check-in score</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', marginTop: 6, color: 'var(--navy-800)' }}>
              {assessment.band.label}
            </h2>
          </div>
          <ScoreRing score={assessment.score} label="score" size={102} stroke={10} />
        </div>
        <p className="muted" style={{ fontSize: '0.92rem' }}>
          {assessment.summary}
        </p>
      </section>

      <section className="card card--flat stack">
        <p className="section-title">Habit breakdown</p>
        {ranked.map((item) => (
          <div className="bar-row" key={item.id}>
            <span>{item.label}</span>
            <span className="bar" role="presentation">
              <span className="bar__fill" style={{ width: `${item.percent}%`, background: item.accent }} />
            </span>
            <span className="bar-row__value">{item.percent}%</span>
          </div>
        ))}
      </section>

      <section className="card card--flat stack">
        <div className="row row--between">
          <p className="section-title">Glucose trend</p>
          <span className="pill">{glucose.length} readings</span>
        </div>
        <TrendChart entries={logs} />
        <div className="grid-2">
          <div className="stat">
            <p className="stat__label">Average reading</p>
            <p className="stat__value">
              {average !== null ? average : '—'}
              {average !== null ? <span style={{ fontSize: '0.85rem', color: 'var(--muted)', marginLeft: 6 }}>mg/dL</span> : null}
            </p>
          </div>
          <div className="stat">
            <p className="stat__label">Readings in 70–180 range</p>
            <p className="stat__value">{inRangePercent !== null ? `${inRangePercent}%` : '—'}</p>
          </div>
        </div>
      </section>

      <section className="card card--flat stack">
        <p className="section-title">Your plan of action</p>
        {assessment.focus.map((item, index) => (
          <div className="focus" key={item.id}>
            <span className="focus__index">{index + 1}</span>
            <div>
              <h3 className="focus__title">{item.title}</h3>
              <p className="muted" style={{ fontSize: '0.9rem', marginTop: 4 }}>
                {item.detail}
              </p>
              <p className="focus__action">
                <span>{item.action}</span>
              </p>
            </div>
          </div>
        ))}
        <p className="note">
          Check-in completed {formatDateTime(assessment.assessedAt)} at {formatTime(assessment.assessedAt)}.
        </p>
      </section>
    </div>
  );
}
