import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTodo } from '@/entities/todo/api/todoApi';
import { todoKeys } from '@/entities/todo/api/queryKeys';
import type { ITodo } from '@/entities/todo/model/types';
import { saveTodosToStorage } from '@/entities/todo/lib/persistence';
import { useFeedbackStore } from '@/features/mutation-feedback/model/useFeedbackStore';

export type UpdateTodoVariables = {
  id: number;
} & Partial<Pick<ITodo, 'title' | 'completed'>>;

export function useUpdateTodo() {
  const queryClient = useQueryClient();
  const setErrorMessage = useFeedbackStore((s) => s.setErrorMessage);

  return useMutation({
    mutationFn: (vars: UpdateTodoVariables) => {
      const { id, ...patch } = vars;
      return updateTodo(id, patch);
    },
    onMutate: async (vars) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueryData<ITodo[]>(todoKeys.all);
      const { id, ...patch } = vars;

      if (previous) {
        const updated = previous.map((t) => (t.id === id ? { ...t, ...patch } : t));
        queryClient.setQueryData<ITodo[]>(todoKeys.all, updated);
        saveTodosToStorage(updated);
      }

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(todoKeys.all, context.previous);
        saveTodosToStorage(context.previous);
      }
      setErrorMessage('Could not update the task. Changes were reverted.');
    },
    onSuccess: (data, vars) => {
      setErrorMessage(null);
      queryClient.setQueryData<ITodo[]>(todoKeys.all, (old) => {
        const updated =
          old?.map((t) =>
          t.id === vars.id
            ? { ...t, ...data, id: vars.id }
            : t
          ) ?? [];
        saveTodosToStorage(updated);
        return updated;
      });
    },
  });
}
