'use client';

import { useState } from 'react';
import type { ITodo } from '@/entities/todo/model/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useUpdateTodo } from '@/features/todo-update/api/useUpdateTodo';
import { useDeleteTodo } from '@/features/todo-delete/api/useDeleteTodo';

interface TodoRowProps {
  todo: ITodo;
}

export function TodoRow({ todo }: TodoRowProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const { mutate: updateTodo, isPending: isUpdating } = useUpdateTodo();
  const { mutate: removeTodo, isPending: isDeleting } = useDeleteTodo();

  const displayTitle = editing ? draft : todo.title;

  const commitTitle = () => {
    const next = draft.trim();
    if (!next || next === todo.title) {
      setDraft(todo.title);
      return;
    }
    updateTodo({ id: todo.id, title: next });
  };

  return (
    <Card size="sm" className="ring-1 ring-border/80">
      <CardContent className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <Checkbox
            checked={todo.completed}
            disabled={isUpdating || isDeleting}
            onCheckedChange={(v) => {
              if (v === 'indeterminate') return;
              updateTodo({ id: todo.id, completed: v });
            }}
            aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
            className="mt-1"
          />
          <div className="min-w-0 flex-1">
            <Input
              value={displayTitle}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={() => {
                setEditing(true);
                setDraft(todo.title);
              }}
              onBlur={() => {
                commitTitle();
                setEditing(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.currentTarget.blur();
                }
                if (e.key === 'Escape') {
                  setDraft(todo.title);
                  setEditing(false);
                  e.currentTarget.blur();
                }
              }}
              disabled={isDeleting}
              className={
                todo.completed ? 'text-muted-foreground line-through' : ''
              }
              aria-label="Task title"
            />
          </div>
        </div>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          disabled={isDeleting}
          onClick={() => removeTodo(todo.id)}
        >
          Delete
        </Button>
      </CardContent>
    </Card>
  );
}
