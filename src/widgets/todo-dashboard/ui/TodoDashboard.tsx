'use client';

import { useMemo } from 'react';
import { useTodos } from '@/entities/todo/api/useTodos';
import { TodoFilter } from '@/features/todo-filter/ui/TodoFilter';
import { useFilterStore } from '@/features/todo-filter/model/useFilterStore';
import { AddTodoForm } from '@/features/todo-create/ui/AddTodoForm';
import { TodoRow } from '@/features/todo-row/ui/TodoRow';
import { MutationFeedback } from '@/features/mutation-feedback/ui/MutationFeedback';

export function TodoDashboard() {
  const { data: todos } = useTodos();
  const { searchQuery, status } = useFilterStore();

  const filteredTodos = useMemo(() => {
    let list = todos ?? [];
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((t) => t.title.toLowerCase().includes(q));
    }
    if (status === 'active') {
      list = list.filter((t) => !t.completed);
    }
    if (status === 'completed') {
      list = list.filter((t) => t.completed);
    }

    // Keep active tasks above done tasks in "All".
    if (status === 'all') {
      const active = list.filter((t) => !t.completed);
      const completed = list.filter((t) => t.completed);
      return [...active, ...completed];
    }

    return list;
  }, [todos, searchQuery, status]);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Personal tasks & notes
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Start with a clean list and add tasks you need. Changes apply instantly in the UI
          (optimistic updates) and are saved in your browser.
        </p>
      </header>

      <MutationFeedback />
      <AddTodoForm />
      <TodoFilter />

      <ul className="flex flex-col gap-2" aria-live="polite">
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            <TodoRow todo={todo} />
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 py-12 text-center text-sm text-muted-foreground">
          {(todos?.length ?? 0) === 0
            ? 'No tasks loaded.'
            : 'No tasks match your filters.'}
        </div>
      )}
    </main>
  );
}
