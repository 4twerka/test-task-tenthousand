'use client';

import { FormEvent, useState } from 'react';
import { useCreateTodo } from '../api/useCreateTodo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function AddTodoForm() {
  const [value, setValue] = useState('');
  const { mutate, isPending } = useCreateTodo();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const title = value.trim();
    if (!title) return;
    mutate(title, {
      onSuccess: () => setValue(''),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
      <Input
        placeholder="New task title"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1"
        disabled={isPending}
        aria-label="New task title"
      />
      <Button type="submit" disabled={isPending || !value.trim()}>
        Add
      </Button>
    </form>
  );
}
