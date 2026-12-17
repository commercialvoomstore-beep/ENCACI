const communes = ['Cocody', 'Angré', 'Riviera', 'Deux-Plateaux', 'Plateau', 'Marcory', 'Treichville', 'Koumassi', 'Port-Bouët', 'Yopougon', 'Abobo', 'Adjamé', 'Attécoubé', 'Bingerville', 'Songon', 'Anyama'];
const villes = ['Yamoussoukro', 'Bouaké', 'San-Pédro', 'Daloa', 'Korhogo', 'Man', 'Abengourou', 'Divo', 'Gagnoa', 'Grand-Bassam', 'Assinie', 'Jacqueville'];

// Bloc de zones d’intervention : mots-clés locaux (communes d’Abidjan et villes de Côte d’Ivoire).
export function ZonesBlock({ subject, heading }: { subject: string; heading?: string }) {
  return <section className="mt-12" aria-labelledby="zones-intervention">
    <h2 id="zones-intervention" className="font-display text-3xl font-bold">{heading ?? `${subject} à Abidjan et partout en Côte d’Ivoire`}</h2>
    <p className="mt-4 leading-8 text-muted-foreground">Basée à Angré Star 14, à Abidjan, ENCACI intervient dans toutes les communes du Grand Abidjan et dans les principales villes ivoiriennes. Quel que soit le lieu de votre chantier, contactez-nous avec l’adresse et la nature des travaux.</p>
    <h3 className="mt-6 font-display text-lg font-bold">Communes d’Abidjan et alentours</h3>
    <ul className="mt-3 flex flex-wrap gap-2">{communes.map(z => <li key={z} className="border border-border bg-secondary px-3 py-1.5 text-sm font-semibold">{z}</li>)}</ul>
    <h3 className="mt-6 font-display text-lg font-bold">Villes de Côte d’Ivoire</h3>
    <ul className="mt-3 flex flex-wrap gap-2">{villes.map(z => <li key={z} className="border border-border bg-secondary px-3 py-1.5 text-sm font-semibold">{z}</li>)}</ul>
  </section>;
}
