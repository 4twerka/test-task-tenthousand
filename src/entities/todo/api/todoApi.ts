import axios from 'axios';
import type { ITodo } from '../model/types';

const BASE_URL = 'https://jsonplaceholder.typicode.com/todos';

const throwIfSimulatedFailure = () => {
  if (process.env.NEXT_PUBLIC_SIMULATE_MUTATION_ERROR === 'true') {
    throw new Error('Simulated mutation failure');
  }
};

export async function fetchTodos(): Promise<ITodo[]> {
  const { data } = await axios.get<ITodo[]>(`${BASE_URL}?_limit=10`);
  return data;
}

export async function createTodo(input: {
  title: string;
  userId: number;
}): Promise<ITodo> {
  throwIfSimulatedFailure();
  const { data } = await axios.post<ITodo>(BASE_URL, {
    title: input.title,
    completed: false,
    userId: input.userId,
  });
  return data;
}

export async function updateTodo(
  id: number,
  patch: Partial<Pick<ITodo, 'title' | 'completed'>>
): Promise<ITodo> {
  throwIfSimulatedFailure();
  const { data } = await axios.patch<ITodo>(`${BASE_URL}/${id}`, patch);
  return data;
}

export async function deleteTodo(id: number): Promise<void> {
  throwIfSimulatedFailure();
  await axios.delete(`${BASE_URL}/${id}`);
}
