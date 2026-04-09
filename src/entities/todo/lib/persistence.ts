import type { ITodo } from '../model/types';

const STORAGE_KEY = 'task-manager.todos';

export function loadTodosFromStorage(): ITodo[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isTodo);
  } catch {
    return [];
  }
}

export function saveTodosToStorage(todos: ITodo[]): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Ignore storage write failures (e.g. private mode quota issues).
  }
}

function isTodo(value: unknown): value is ITodo {
  if (!value || typeof value !== 'object') return false;

  const candidate = value as Partial<ITodo>;
  return (
    typeof candidate.id === 'number' &&
    typeof candidate.title === 'string' &&
    typeof candidate.completed === 'boolean' &&
    typeof candidate.userId === 'number'
  );
}
