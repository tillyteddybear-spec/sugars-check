import { useState } from 'react';
import { formatDateTime, formatTime, isToday } from '../lib/format';
import type { LogEntry, LogKind } from '../types';
import { Icon } from './ui';

const KINDS: { id: LogKind; label: string; icon: 'drop' | 'meal' | 'walk' }[] = [
  { id: 'glucose', label: 'Glucose', icon: 'drop' },
  { id: 'meal', label: 'Meal', icon: 'meal' },
  { id: 'activity', label: 'Activity', icon: 'walk' },
];

const ICONS: Record<LogKind, 'drop' | 'meal' | 'walk'> = {
  glucose: 'drop',
  meal: 'meal',
  activity: 'walk',
};

export default function TrackTab({
  logs,
  onAdd,
  onRemove,
}: {
  logs: LogEntry[];
  onAdd: (kind: LogKind, label: string, value: number | null) => void;
  onRemove: (id: string) => void;
}) {
  const [kind, setKind] = useState<LogKind>('glucose');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFlash(null);

    if (kind === 'glucose') {
      const value = Number(amount);
      if (!amount.trim() || !Number.isFinite(value) || value < 20 || value > 600) {
        setError('Enter a glucose reading between 20 and 600 mg/dL.');
        return;
      }
      onAdd('glucose', note.trim() || 'Blood sugar reading', Math.round(value));
      setError(null);
      setAmount('');
      setNote('');
      setFlash('Reading saved to your log.');
      return;
    }

    if (!note.trim()) {
      setError(kind === 'meal' ? 'Add a short note about the meal.' : 'Add a short note about the activity.');
      return;
    }

    onAdd(kind, note.trim(), null);
    setError(null);
    setNote('');
    setFlash(kind === 'meal' ? 'Meal saved to your log.' : 'Activity saved to your log.');
  }

  return (
    <div className="stack">
      <form className="card card--flat stack" onSubmit={submit}>
        <div>
          <p className="section-title">Add an entry</p>
          <p className="muted" style={{ fontSize: '0.88rem', marginTop: 4 }}>
            Everything stays on this device and feeds your Insights tab.
          </p>
        </div>

        <div className="chips" role="group" aria-label="Entry type">
          {KINDS.map((item) => (
            <button
              type="button"
              key={item.id}
              className={kind === item.id ? 'chip is-active' : 'chip'}
              aria-pressed={kind === item.id}
              onClick={() => {
                setKind(item.id);
                setError(null);
                setFlash(null);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="row" style={{ alignItems: 'flex-end', flexWrap: 'wrap' }}>
          {kind === 'glucose' ? (
            <label className="field">
              <span className="field__label">Reading (mg/dL)</span>
              <input
                className="input"
                type="number"
                inputMode="numeric"
                min={20}
                max={600}
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="e.g. 118"
              />
            </label>
          ) : null}

          <label className="field" style={{ flex: 2 }}>
            <span className="field__label">
              {kind === 'glucose' ? 'Note (optional)' : kind === 'meal' ? 'What did you eat?' : 'What did you do?'}
            </span>
            <input
              className="input"
              value={note}
              maxLength={120}
              onChange={(event) => setNote(event.target.value)}
              placeholder={
                kind === 'glucose' ? 'Before breakfast' : kind === 'meal' ? 'Rice, lentils, salad' : '20 minute walk'
              }
            />
          </label>
        </div>

        {error ? <p style={{ color: 'var(--warn)', fontSize: '0.88rem' }}>{error}</p> : null}
        {flash ? <p style={{ color: 'var(--success)', fontSize: '0.88rem' }}>{flash}</p> : null}

        <button type="submit" className="btn btn--primary btn--block">
          <Icon name="plus" size={18} />
          Save entry
        </button>
      </form>

      <section className="stack">
        <div className="row row--between">
          <p className="section-title">Your log</p>
          <span className="pill">{logs.length} total</span>
        </div>

        {logs.length === 0 ? (
          <div className="empty">Nothing logged yet. Add your first reading above.</div>
        ) : (
          <div className="log-list">
            {logs.map((entry) => (
              <article className="log-item" key={entry.id}>
                <span className="log-item__icon">
                  <Icon name={ICONS[entry.kind]} size={18} />
                </span>
                <div>
                  <p className="log-item__title">
                    {entry.kind === 'glucose' && entry.value !== null ? `${entry.value} mg/dL` : entry.label}
                  </p>
                  <p className="log-item__meta">
                    {entry.kind === 'glucose' && entry.label !== 'Blood sugar reading' ? `${entry.label} · ` : ''}
                    {isToday(entry.at) ? `Today, ${formatTime(entry.at)}` : `${formatDateTime(entry.at)}, ${formatTime(entry.at)}`}
                  </p>
                </div>
                <button type="button" className="icon-btn" aria-label={`Delete entry ${entry.label}`} onClick={() => onRemove(entry.id)}>
                  <Icon name="trash" size={16} />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
