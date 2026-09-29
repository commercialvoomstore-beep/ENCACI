import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/services/$id')({
  component: ServiceLayout,
});

function ServiceLayout() {
  return <Outlet />;
}