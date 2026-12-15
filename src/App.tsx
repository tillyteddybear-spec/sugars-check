import { useCallback, useEffect, useState } from 'react';
import HomeTab from './components/HomeTab';
import InsightsTab from './components/InsightsTab';
import LearnTab from './components/LearnTab';
import ProfileTab from './components/ProfileTab';
import QuizFlow from './components/QuizFlow';
import TrackTab from './components/TrackTab';
import { Icon } from './components/ui';
import { fetchLibrary, fetchQuiz } from './lib/api';
import { greeting, initialsOf } from './lib/format';
import { clearLogs, clearProfile, loadLogs, loadProfile, newId, saveLogs, saveProfile } from './lib/storage';
import type { LibraryItem, LogEntry, LogKind, Profile, QuizQuestion, TabId } from './types';

const NAV: { id: TabId; label: string; icon: 'home' | 'track' | 'insights' | 'learn' | 'profile' }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'track', label: 'Track', icon: 'track' },
  { id: 'insights', label: 'Insights', icon: 'insights' },
  { id: 'learn', label: 'Learn', icon: 'learn' },
  { id: 'profile', label: 'Profile', icon: 'profile' },
];

export default function App() {
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(() => loadProfile());
  const [logs, setLogs] = useState<LogEntry[]>(() => loadLogs());
  const [tab, setTab] = useState<TabId>('home');

  const loadContent = useCallback(async () => {
    setLoadError(null);
    setQuestions(null);
    try {
      const [quizQuestions, libraryItems] = await Promise.all([fetchQuiz(), fetchLibrary()]);
      setQuestions(quizQuestions);
      setLibrary(libraryItems);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Could not reach the Sugars Check service.');
    }
  }, []);

  useEffect(() => {
    void loadContent();
  }, [loadContent]);

  const addLog = useCallback((kind: LogKind, label: string, value: number | null) => {
    setLogs((current) => {
      const next: LogEntry[] = [{ id: newId(), kind, label, value, at: new Date().toISOString() }, ...current];
      saveLogs(next);
      return next;
    });
  }, []);

  const removeLog = useCallback((id: string) => {
    setLogs((current) => {
      const next = current.filter((entry) => entry.id !== id);
      saveLogs(next);
      return next;
    });
  }, []);

  const wipeLogs = useCallback(() => {
    clearLogs();
    setLogs([]);
  }, []);

  const handleComplete = useCallback((next: Profile) => {
    saveProfile(next);
    setProfile(next);
    setTab('home');
  }, []);

  const handleRetake = useCallback(() => {
    clearProfile();
    setProfile(null);
    setTab('home');
  }, []);

  const handleRename = useCallback((name: string) => {
    setProfile((current) => {
      if (!current) return current;
      const next = { ...current, name: name.trim() || 'Friend' };
      saveProfile(next);
      return next;
    });
  }, []);

  if (loadError) {
    return (
      <main className="quiz">
        <section className="quiz__card" style={{ textAlign: 'center' }}>
          <p className="quiz__eyebrow">Connection issue</p>
          <h1 className="quiz__prompt">We couldn't load your check-in.</h1>
          <p className="quiz__helper">{loadError}</p>
          <button type="button" className="btn btn--primary btn--block" onClick={() => void loadContent()}>
            Try again
          </button>
        </section>
      </main>
    );
  }

  if (!questions) {
    return (
      <main className="quiz">
        <div className="quiz__brand">
          <span className="brand__mark">
            <Icon name="drop" size={18} />
          </span>
          Sugars Check
        </div>
        <section className="quiz__card" style={{ textAlign: 'center' }}>
          <p className="quiz__eyebrow">Preparing</p>
          <h1 className="quiz__prompt">Loading your check-in…</h1>
        </section>
      </main>
    );
  }

  if (!profile) {
    return <QuizFlow questions={questions} onComplete={handleComplete} />;
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand__mark">
            <Icon name="drop" size={18} />
          </span>
          Sugars Check
        </div>

        <nav className="nav" aria-label="Primary">
          {NAV.map((item) => (
            <button
              type="button"
              key={item.id}
              className={tab === item.id ? 'nav__item is-active' : 'nav__item'}
              aria-current={tab === item.id ? 'page' : undefined}
              onClick={() => setTab(item.id)}
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <p className="sidebar__foot">
          Pearls of practice, safely kept.
          <br />
          Educational guidance only — not a diagnosis.
        </p>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1 className="topbar__hello">
              {greeting()}, {profile.name}
            </h1>
            <p className="topbar__sub">
              {tab === 'home' ? 'Your check-in is saved on this device.' : NAV.find((item) => item.id === tab)?.label}
            </p>
          </div>
          <div className="avatar" aria-hidden="true">
            {initialsOf(profile.name)}
          </div>
        </header>

        {tab === 'home' && <HomeTab profile={profile} logs={logs} library={library} onGoTo={setTab} />}
        {tab === 'track' && <TrackTab logs={logs} onAdd={addLog} onRemove={removeLog} />}
        {tab === 'insights' && <InsightsTab profile={profile} logs={logs} />}
        {tab === 'learn' && <LearnTab library={library} />}
        {tab === 'profile' && (
          <ProfileTab profile={profile} logs={logs} onRename={handleRename} onRetake={handleRetake} onClearLogs={wipeLogs} />
        )}
      </main>

      <nav className="tabbar" aria-label="Primary">
        {NAV.map((item) => (
          <button
            type="button"
            key={item.id}
            className={tab === item.id ? 'tabbar__item is-active' : 'tabbar__item'}
            aria-current={tab === item.id ? 'page' : undefined}
            onClick={() => setTab(item.id)}
          >
            <Icon name={item.icon} size={20} />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
