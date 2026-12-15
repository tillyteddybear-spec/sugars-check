import { useState } from 'react';
import { formatDateTime } from '../lib/format';
import type { LogEntry, Profile } from '../types';

export default function ProfileTab({
  profile,
  logs,
  onRename,
  onRetake,
  onClearLogs,
}: {
  profile: Profile;
  logs: LogEntry[];
  onRename: (name: string) => void;
  onRetake: () => void;
  onClearLogs: () => void;
}) {
  const [name, setName] = useState(profile.name);
  const [saved, setSaved] = useState(false);

  function saveName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onRename(name);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  const glucoseCount = logs.filter((entry) => entry.kind === 'glucose').length;

  return (
    <div className="stack">
      <section className="card card--flat stack">
        <p className="section-title">Your details</p>
        <form className="row" style={{ alignItems: 'flex-end', flexWrap: 'wrap' }} onSubmit={saveName}>
          <label className="field">
            <span className="field__label">Display name</span>
            <input
              className="input"
              value={name}
              maxLength={40}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your first name"
            />
          </label>
          <button type="submit" className="btn btn--primary">
            Save
          </button>
        </form>
        {saved ? <p style={{ color: 'var(--success)', fontSize: '0.86rem' }}>Name updated.</p> : null}
      </section>

      <section className="card card--flat stack">
        <p className="section-title">Check-in snapshot</p>
        <div className="grid-2">
          <div className="stat">
            <p className="stat__label">Score</p>
            <p className="stat__value">{profile.assessment.score}</p>
            <p className="stat__label">{profile.assessment.band.label}</p>
          </div>
          <div className="stat">
            <p className="stat__label">Entries logged</p>
            <p className="stat__value">{logs.length}</p>
            <p className="stat__label">{glucoseCount} glucose readings</p>
          </div>
        </div>

        <div className="stack" style={{ gap: 10 }}>
          {profile.assessment.breakdown.map((item) => (
            <div className="bar-row" key={item.id}>
              <span>{item.label}</span>
              <span className="bar" role="presentation">
                <span className="bar__fill" style={{ width: `${item.percent}%`, background: item.accent }} />
              </span>
              <span className="bar-row__value">{item.percent}%</span>
            </div>
          ))}
        </div>

        <p className="note">Completed {formatDateTime(profile.completedAt)} · stored on this device only.</p>
      </section>

      <section className="card card--flat stack">
        <p className="section-title">Manage your data</p>
        <button type="button" className="btn btn--ghost btn--block" onClick={onRetake}>
          Retake the check-in quiz
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--block danger"
          onClick={onClearLogs}
          disabled={logs.length === 0}
        >
          Clear all logged entries
        </button>
        <p className="note">
          Sugars Check is a prototype and offers educational guidance only. For diagnosis or treatment, speak with a
          qualified clinician.
        </p>
      </section>
    </div>
  );
}
