import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTodo } from '@/entities/todo/api/todoApi';
import { todoKeys } from '@/entities/todo/api/queryKeys';
import type { ITodo } from '@/entities/todo/model/types';
import { saveTodosToStorage } from '@/entities/todo/lib/persistence';
import { useFeedbackStore } from '@/features/mutation-feedback/model/useFeedbackStore';

export function useDeleteTodo() {
  const queryClient = useQueryClient();
  const setErrorMessage = useFeedbackStore((s) => s.setErrorMessage);

  return useMutation({
    mutationFn: (id: number) => deleteTodo(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueryData<ITodo[]>(todoKeys.all);

      if (previous) {
        const updated = previous.filter((todo) => todo.id !== deletedId);
        queryClient.setQueryData<ITodo[]>(todoKeys.all, updated);
        saveTodosToStorage(updated);
      }

      return { previous };
    },
    onError: (_err, _deletedId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(todoKeys.all, context.previous);
        saveTodosToStorage(context.previous);
      }
      setErrorMessage('Could not delete the task. It was restored.');
    },
    onSuccess: () => {
      setErrorMessage(null);
    },
  });
}
