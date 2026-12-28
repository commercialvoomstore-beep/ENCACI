// Construit une URL à partir d'un modèle de route de style TanStack ("/services/$id/$itemId").
export function buildPath(to: string, params?: Record<string, string>): string {
  return to.replace(/\$(\w+)/g, (_, k: string) => encodeURIComponent(params?.[k] ?? ''));
}
