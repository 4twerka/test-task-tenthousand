import { useSuspenseQuery } from '@tanstack/react-query';
import { todoKeys } from './queryKeys';
import { fetchTodos } from './todoApi';

export function useTodos() {
  return useSuspenseQuery({
    queryKey: todoKeys.all,
    queryFn: fetchTodos,
    // JSONPlaceholder doesn't persist mutations — never refetch to avoid
    // overwriting optimistic cache updates with stale server data.
    staleTime: Infinity,
  });
}
