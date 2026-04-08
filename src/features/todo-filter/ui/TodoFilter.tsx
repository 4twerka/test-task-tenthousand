'use client';

import { useFilterStore, type TodoFilterStatus } from '../model/useFilterStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const segments: { value: TodoFilterStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

export function TodoFilter() {
  const { searchQuery, setSearchQuery, status, setStatus } = useFilterStore();

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex-1">
        <label htmlFor="todo-search" className="mb-1.5 block text-sm font-medium text-muted-foreground">
          Search
        </label>
        <Input
          id="todo-search"
          type="search"
          placeholder="Filter by title"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Filter tasks by title"
        />
      </div>
      <div className="flex shrink-0 gap-1 rounded-lg border border-border bg-muted/40 p-1">
        {segments.map(({ value, label }) => (
          <Button
            key={value}
            type="button"
            variant="ghost"
            size="sm"
            className={cn(
              status === value && 'bg-background shadow-sm ring-1 ring-border'
            )}
            onClick={() => setStatus(value)}
            aria-pressed={status === value}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
