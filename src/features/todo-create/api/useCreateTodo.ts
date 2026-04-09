import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTodo } from '@/entities/todo/api/todoApi';
import { todoKeys } from '@/entities/todo/api/queryKeys';
import type { ITodo } from '@/entities/todo/model/types';
import { saveTodosToStorage } from '@/entities/todo/lib/persistence';
import { useFeedbackStore } from '@/features/mutation-feedback/model/useFeedbackStore';

const DEFAULT_USER_ID = 1;

export function useCreateTodo() {
  const queryClient = useQueryClient();
  const setErrorMessage = useFeedbackStore((s) => s.setErrorMessage);

  return useMutation({
    mutationFn: (title: string) =>
      createTodo({ title: title.trim(), userId: DEFAULT_USER_ID }),
    onMutate: async (title) => {
      const trimmed = title.trim();
      if (!trimmed) return { previous: undefined as ITodo[] | undefined, tempId: undefined };

      await queryClient.cancelQueries({ queryKey: todoKeys.all });
      const previous = queryClient.getQueryData<ITodo[]>(todoKeys.all);
      const tempId = -(Date.now() * 1000 + Math.floor(Math.random() * 1000));

      const optimistic: ITodo = {
        id: tempId,
        title: trimmed,
        completed: false,
        userId: DEFAULT_USER_ID,
      };

      const updated = [optimistic, ...(previous ?? [])];
      queryClient.setQueryData<ITodo[]>(todoKeys.all, updated);
      saveTodosToStorage(updated);

      return { previous, tempId };
    },
    onError: (_err, _title, context) => {
      if (context?.previous) {
        queryClient.setQueryData(todoKeys.all, context.previous);
        saveTodosToStorage(context.previous);
      }
      setErrorMessage('Could not create the task. Your list was restored.');
    },
    onSuccess: (data, _title, context) => {
      setErrorMessage(null);
      if (context?.tempId != null) {
        queryClient.setQueryData<ITodo[]>(todoKeys.all, (old) => {
          const updated =
            old?.map((t) =>
            t.id === context.tempId
              ? {
                  ...t,
                  title: data.title,
                  userId: data.userId,
                }
              : t
            ) ?? [];
          saveTodosToStorage(updated);
          return updated;
        });
      }
    },
  });
}
