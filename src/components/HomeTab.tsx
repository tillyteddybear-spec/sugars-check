import { formatTime, isToday } from '../lib/format';
import type { LibraryItem, LogEntry, Profile, TabId } from '../types';
import { Icon, ScoreRing } from './ui';

const LIBRARY_MATCH: Record<string, string> = {
  monitoring: 'basics',
  nutrition: 'nutrition',
  activity: 'activity',
  sleep: 'sleep',
  energy: 'energy',
};

export default function HomeTab({
  profile,
  logs,
  library,
  onGoTo,
}: {
  profile: Profile;
  logs: LogEntry[];
  library: LibraryItem[];
  onGoTo: (tab: TabId) => void;
}) {
  const { assessment } = profile;
  const glucose = logs.filter((entry) => entry.kind === 'glucose' && typeof entry.value === 'number');
  const latest = glucose[0];
  const todayCount = logs.filter((entry) => isToday(entry.at)).length;

  const topFocus = assessment.focus[0];
  const tipTag = topFocus ? LIBRARY_MATCH[topFocus.id] : undefined;
  const tip = library.find((item) => item.tag.toLowerCase() === tipTag) ?? library[0];

  return (
    <div className="stack">
      <section className="hero">
        <div className="hero__text">
          <p className="hero__label">Today's picture</p>
          <h2 className="hero__title">{assessment.band.label}</h2>
          <p className="hero__blurb">{assessment.band.blurb}</p>
          <div className="hero__meta">
            <span className="pill pill--outline">{assessment.focus.length} focus areas</span>
            <span className="pill pill--outline">
              Strongest · {assessment.strongest.label} {assessment.strongest.percent}%
            </span>
          </div>
        </div>
        <ScoreRing score={assessment.score} label="score" size={132} stroke={12} tone="pearl" />
      </section>

      <div className="grid-2">
        <article className="stat">
          <p className="stat__label">Logged today</p>
          <p className="stat__value">{todayCount}</p>
          <p className="stat__label">readings, meals and movement</p>
        </article>
        <article className="stat">
          <p className="stat__label">Latest glucose</p>
          <p className="stat__value">
            {latest ? `${latest.value}` : '—'}
            <span style={{ fontSize: '0.9rem', color: 'var(--muted)', marginLeft: 6 }}>mg/dL</span>
          </p>
          <p className="stat__label">{latest ? `Logged at ${formatTime(latest.at)}` : 'No reading logged yet'}</p>
        </article>
      </div>

      <section className="card card--flat stack">
        <p className="section-title">This week's focus</p>
        {assessment.focus.map((item, index) => (
          <div className="focus" key={item.id}>
            <span className="focus__index">{index + 1}</span>
            <div>
              <h3 className="focus__title">{item.title}</h3>
              <p className="muted" style={{ fontSize: '0.9rem', marginTop: 4 }}>
                {item.detail}
              </p>
              <p className="focus__action">
                <Icon name="check" size={16} />
                <span>{item.action}</span>
              </p>
            </div>
          </div>
        ))}
      </section>

      <div className="grid-2">
        <button type="button" className="btn btn--primary btn--block" onClick={() => onGoTo('track')}>
          <Icon name="plus" size={18} />
          Log a reading
        </button>
        <button type="button" className="btn btn--ghost btn--block" onClick={() => onGoTo('insights')}>
          <Icon name="insights" size={18} />
          See my insights
        </button>
      </div>

      {tip ? (
        <section className="card card--flat">
          <p className="section-title">Pearl of the day</p>
          <h3 className="article__title">{tip.title}</h3>
          <p className="muted" style={{ fontSize: '0.92rem' }}>
            {tip.summary}
          </p>
          <div className="row row--between" style={{ marginTop: 14 }}>
            <span className="pill">{tip.tag}</span>
            <button type="button" className="btn btn--ghost" onClick={() => onGoTo('learn')}>
              Read in Learn
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
