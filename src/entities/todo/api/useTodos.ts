import { useEffect } from 'react';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { todoKeys } from './queryKeys';
import { loadTodosFromStorage } from '../lib/persistence';

export function useTodos() {
  const queryClient = useQueryClient();

  const query = useSuspenseQuery({
    queryKey: todoKeys.all,
    // Keep server HTML and first client render identical to avoid hydration mismatches.
    queryFn: async () => [],
    staleTime: Infinity,
  });

  useEffect(() => {
    const stored = loadTodosFromStorage();
    queryClient.setQueryData(todoKeys.all, stored);
  }, [queryClient]);

  return query;
}
