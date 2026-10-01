import { createFileRoute, redirect } from '@tanstack/react-router';

// Ancienne URL courte : la prestation conserve son emplacement dans le gros œuvre.
export const Route = createFileRoute('/services/amenagement-terrain-terrassement')({
  beforeLoad: () => {
    throw redirect({ to: '/services/$id/$itemId', params: { id: 'gros-oeuvre', itemId: 'terrassement' }, replace: true });
  },
});