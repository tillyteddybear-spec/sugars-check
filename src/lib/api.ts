import type { Assessment, LibraryItem, QuizQuestion } from '../types';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
  });

  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const body = (await response.json()) as { message?: string };
      if (body?.message) detail = body.message;
    } catch {
      /* keep the status-based message */
    }
    throw new Error(detail);
  }

  return (await response.json()) as T;
}

export async function fetchQuiz(): Promise<QuizQuestion[]> {
  const data = await request<{ questions: QuizQuestion[] }>('/api/quiz');
  return data.questions;
}

export async function fetchLibrary(): Promise<LibraryItem[]> {
  const data = await request<{ library: LibraryItem[] }>('/api/library');
  return data.library;
}

export async function assessQuiz(answers: number[]): Promise<Assessment> {
  return request<Assessment>('/api/quiz/assess', {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });
}
