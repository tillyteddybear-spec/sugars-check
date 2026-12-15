import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, library, questions } from './content.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

const BANDS = [
  { min: 78, id: 'steady', label: 'Steady', blurb: 'Your habits are already holding your readings in a good place. Keep the rhythm going.' },
  { min: 50, id: 'watch', label: 'Worth watching', blurb: 'A couple of areas are pulling against you. Small, steady changes will move them fastest.' },
  { min: 0, id: 'priority', label: 'High priority', blurb: 'Several areas need attention soon. Start with one focus area and add the next when it sticks.' },
];

function scoreQuiz(answers) {
  const perCategory = new Map();

  questions.forEach((question, index) => {
    const optionIndex = answers[index];
    const option = question.options[optionIndex];
    const bucket = perCategory.get(question.category) || { sum: 0, count: 0 };
    bucket.sum += option.points;
    bucket.count += 1;
    perCategory.set(question.category, bucket);
  });

  const breakdown = categories
    .filter((category) => perCategory.has(category.id))
    .map((category) => {
      const bucket = perCategory.get(category.id);
      const percent = Math.round((bucket.sum / (bucket.count * 3)) * 100);
      return { id: category.id, label: category.label, accent: category.accent, percent };
    });

  const totalPoints = questions.reduce((sum, question, index) => sum + question.options[answers[index]].points, 0);
  const score = Math.round((totalPoints / (questions.length * 3)) * 100);
  const band = BANDS.find((entry) => score >= entry.min);

  const ranked = [...breakdown].sort((a, b) => a.percent - b.percent);
  const weak = ranked.filter((entry) => entry.percent < 80).slice(0, 3);
  const chosen = weak.length > 0 ? weak : ranked.slice(0, 1);

  const focus = chosen.map((entry) => {
    const category = categories.find((item) => item.id === entry.id);
    return {
      id: entry.id,
      label: entry.label,
      percent: entry.percent,
      accent: entry.accent,
      title: category.focusTitle,
      detail: category.focusDetail,
      action: category.action,
    };
  });

  const strongest = ranked[ranked.length - 1];

  return {
    score,
    band: { id: band.id, label: band.label, blurb: band.blurb },
    breakdown,
    focus,
    strongest: { id: strongest.id, label: strongest.label, percent: strongest.percent },
    summary:
      chosen.length > 0
        ? `Start with ${chosen[0].label.toLowerCase()} — it scored ${chosen[0].percent}% and is your biggest lever this week. ${strongest.label} is already at ${strongest.percent}%.`
        : `Every area scored above 80%. Keep ${strongest.label.toLowerCase()} going and re-check in a month.`,
    assessedAt: new Date().toISOString(),
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sugars-check', version: '0.1.0' });
});

app.get('/api/quiz', (_req, res) => {
  res.json({ questions });
});

app.get('/api/library', (_req, res) => {
  res.json({ library });
});

app.post('/api/quiz/assess', (req, res) => {
  const answers = req.body && req.body.answers;
  if (!Array.isArray(answers) || answers.length !== questions.length) {
    return res.status(400).json({ error: 'invalid_answers', message: `Expected ${questions.length} answers.` });
  }

  for (let index = 0; index < questions.length; index += 1) {
    const value = answers[index];
    const optionCount = questions[index].options.length;
    if (!Number.isInteger(value) || value < 0 || value >= optionCount) {
      return res.status(400).json({ error: 'invalid_answers', message: `Answer ${index + 1} is out of range.` });
    }
  }

  res.json(scoreQuiz(answers));
});

app.use(express.static(distDir, { index: false, maxAge: '1h' }));

app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distDir, 'index.html'));
});

app.use((err, _req, res, _next) => {
  console.error('Unhandled request error', err);
  res.status(500).json({ error: 'server_error' });
});

app.listen(PORT, HOST, () => {
  console.log(`Sugars Check listening on http://${HOST}:${PORT}`);
});
