// Titres de page incitatifs : ajoute un appel à l'action en gardant 60 caractères maximum.
export const DEVIS = [' : devis rapide', ' : devis'];
export const PRIX = [' : prix sur demande', ' : demandez un prix', ' : prix'];

export function actionTitle(title: string, suffixes: string[] = DEVIS): string {
  const base = title.replace(/\s*[|—–-]\s*ENCACI.*$/i, '').replace(/\s*:\s*(demandez votre prix|prix sur demande|devis rapide)$/i, '').trim();
  const first = base.split(/\s+[|—–]\s+/)[0]!.trim();
  const noCity = base.replace(/\s+à Abidjan$/i, '');
  const short = base.split(/\s+\/\s+|\s+\(|\s+ou\s+|\s+et\s+/)[0]!.trim();
  for (const s of suffixes) for (const b of [base, noCity, short, first]) if (`${b}${s}`.length <= 60) return `${b}${s}`;
  return base.length <= 60 ? base : first;
}
