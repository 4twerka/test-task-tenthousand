import { useSuspenseQuery } from '@tanstack/react-query';
import { fetchTodos } from './todoApi';
import { todoKeys } from './queryKeys';

export function useTodos() {
  return useSuspenseQuery({
    queryKey: todoKeys.all,
    queryFn: fetchTodos,
    staleTime: 60 * 1000,
  });
}
