import { useState } from 'react';
import { assessQuiz } from '../lib/api';
import type { Assessment, Profile, QuizQuestion } from '../types';
import { Icon, ScoreRing } from './ui';

type Phase = 'intro' | 'quiz' | 'result';

export default function QuizFlow({
  questions,
  onComplete,
}: {
  questions: QuizQuestion[];
  onComplete: (profile: Profile) => void;
}) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [name, setName] = useState('');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(() => questions.map(() => -1));
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [pending, setPending] = useState(false);
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = questions.length;
  const question = questions[index];
  const selected = answers[index];
  const isLast = index === total - 1;

  async function submit(finalAnswers: number[]) {
    setPending(true);
    setError(null);
    try {
      const result = await assessQuiz(finalAnswers);
      setAssessment(result);
      setPhase('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'We could not score your check-in. Please try again.');
    } finally {
      setPending(false);
    }
  }

  function choose(optionIndex: number) {
    if (locked || pending) return;
    const nextAnswers = [...answers];
    nextAnswers[index] = optionIndex;
    setAnswers(nextAnswers);
    setLocked(true);
    // A short beat lets the selection register before moving on.
    window.setTimeout(() => {
      if (isLast) {
        void submit(nextAnswers).finally(() => setLocked(false));
        return;
      }
      setIndex((value) => value + 1);
      setLocked(false);
    }, 220);
  }

  function enterApp() {
    if (!assessment) return;
    onComplete({
      name: name.trim() || 'Friend',
      answers,
      assessment,
      completedAt: new Date().toISOString(),
    });
  }

  return (
    <main className="quiz">
      <div className="quiz__brand">
        <span className="brand__mark">
          <Icon name="drop" size={18} />
        </span>
        Sugars Check
      </div>

      {phase === 'intro' && (
        <section className="quiz__card">
          <p className="quiz__eyebrow">Your check-in · 5 questions</p>
          <h1 className="quiz__prompt">Let's see how your sugar habits are doing.</h1>
          <p className="quiz__helper">
            Five quick questions about checking, drinks, movement, sleep and energy. It takes under a minute and
            shapes the plan you'll see on your dashboard.
          </p>

          <label className="field">
            <span className="field__label">What should we call you? (optional)</span>
            <input
              className="quiz__name"
              style={{ marginTop: 0 }}
              value={name}
              maxLength={40}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your first name"
            />
          </label>

          <div className="quiz__footer">
            <span className="muted" style={{ fontSize: '0.82rem' }}>
              No account, no email.
            </span>
            <button type="button" className="btn btn--primary" onClick={() => setPhase('quiz')}>
              Start check-in
              <Icon name="check" size={16} />
            </button>
          </div>
        </section>
      )}

      {phase === 'quiz' && question && (
        <section className="quiz__card">
          <div className="quiz__progress" aria-hidden="true">
            {questions.map((item, itemIndex) => (
              <span key={item.id} className={itemIndex <= index ? 'is-done' : undefined} />
            ))}
          </div>

          <p className="quiz__eyebrow">
            Question {index + 1} of {total}
          </p>
          <h1 className="quiz__prompt">{question.prompt}</h1>
          <p className="quiz__helper">{question.helper}</p>

          <div className="options" role="radiogroup" aria-label={question.prompt}>
            {question.options.map((option, optionIndex) => (
              <button
                type="button"
                key={option.label}
                role="radio"
                aria-checked={selected === optionIndex}
                className={selected === optionIndex ? 'option is-selected' : 'option'}
                disabled={pending}
                onClick={() => choose(optionIndex)}
              >
                <span>{option.label}</span>
                <span className="option__dot" aria-hidden="true" />
              </button>
            ))}
          </div>

          {error ? <p className="quiz__error">{error}</p> : null}

          <div className="quiz__footer">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => (index === 0 ? setPhase('intro') : setIndex((value) => value - 1))}
              disabled={pending}
            >
              Back
            </button>
            <span className="muted" style={{ fontSize: '0.84rem', textAlign: 'right' }}>
              {pending ? 'Scoring your check-in…' : isLast ? 'Pick an answer to see your result' : 'Pick an answer to continue'}
            </span>
          </div>
        </section>
      )}

      {phase === 'result' && assessment && (
        <section className="quiz__card result">
          <p className="quiz__eyebrow">Check-in complete</p>
          <div className="result__score">
            <ScoreRing score={assessment.score} label="of 100" size={148} stroke={13} />
          </div>
          <h1 className="result__band">{assessment.band.label}</h1>
          <p className="quiz__helper" style={{ marginTop: 8 }}>
            {assessment.band.blurb}
          </p>

          <div className="result__list">
            {assessment.focus.map((item) => (
              <div className="result__item" key={item.id}>
                <div className="row row--between">
                  <strong style={{ color: 'var(--navy-800)' }}>{item.title}</strong>
                  <span className="pill">{item.label} {item.percent}%</span>
                </div>
                <p className="muted" style={{ fontSize: '0.88rem', marginTop: 8 }}>
                  {item.action}
                </p>
              </div>
            ))}
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={enterApp}>
            Go to my dashboard
          </button>
          <p className="note" style={{ marginTop: 14 }}>
            Educational guidance only. Sugars Check does not diagnose or replace a clinician.
          </p>
        </section>
      )}
    </main>
  );
}
