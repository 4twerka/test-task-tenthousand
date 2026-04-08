import { Suspense } from 'react';
import { TodoDashboard } from '@/widgets/todo-dashboard/ui/TodoDashboard';
import { TodoDashboardSkeleton } from '@/widgets/todo-dashboard/ui/TodoDashboardSkeleton';

export default function Home() {
  return (
    <Suspense fallback={<TodoDashboardSkeleton />}>
      <TodoDashboard />
    </Suspense>
  );
}
