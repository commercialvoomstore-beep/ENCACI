import type { SpecialtyRichContent } from './specialty-content';
import { newSpecialtiesA } from './new-specialties-a';
import { newSpecialtiesB } from './new-specialties-b';
import { newSpecialtiesC1 } from './new-specialties-c1';
import { newSpecialtiesC2 } from './new-specialties-c2';
import { newSpecialtiesC3 } from './new-specialties-c3';
import { newSpecialtiesC4 } from './new-specialties-c4';
import type { TradeDef } from './new-specialties-types';

// Génère, à partir d’une définition compacte par métier, la fiche « Notre spécialité » (liste + page)
// et son contenu long (H1, H2, H3, tableau, FAQ). Aucun prix, délai, volume ou marque n’est indiqué.

const defs: TradeDef[] = [...newSpecialtiesA, ...newSpecialtiesB, ...newSpecialtiesC1, ...newSpecialtiesC2, ...newSpecialtiesC3, ...newSpecialtiesC4];

export const newSpecialtyList = defs.map((d, i) => ({
  number: String(15 + i), id: d.id, title: d.title, role: d.role,
  metaTitle: `${d.role} à Abidjan, Côte d’Ivoire`, image: d.img, summary: d.sum, description: d.desc, scope: d.scope,
}));

export const newSpecialtyContent: Record<string, SpecialtyRichContent> = Object.fromEntries(defs.map(d => [d.id, {
  h1: d.h1,
  description: d.desc,
  metaDescription: d.m,
  definitionHeading: `${d.title} : en quoi consiste ce métier ?`,
  definitionText: d.def,
  tableHeading: `${d.title} : quels travaux et quels contrôles ?`,
  tableHeaders: ['Travaux', 'Ce que nous réalisons', 'Points contrôlés'],
  tableRows: d.rows,
  sections: [
    { title: d.s1[0], text: d.s1[1] },
    { title: d.s2[0], text: d.s2[1] },
    { title: `${d.title} à Abidjan : les points d’attention locaux`, text: d.loc },
  ],
  steps: d.steps.map(([title, text]) => ({ title, text })),
  benefits: d.ben,
  faqHeading: `${d.title} à Abidjan : vos questions fréquentes`,
  faq: d.faq.map(([q, a]) => ({ q, a })),
  quoteHeading: `Demandez un devis ${d.kw} à Abidjan`,
  quoteText: `Décrivez-nous votre projet (lieu, type de bâtiment, plans ou photos si vous en avez) et ENCACI étudie votre demande de ${d.kw} à Abidjan ou ailleurs en Côte d’Ivoire. Contactez-nous au 07 57 59 68 05 ou depuis la page contact.`,
} satisfies SpecialtyRichContent]));

export const newSpecialtyMeta: Record<string, { title: string; description: string }> = Object.fromEntries(defs.map(d => [d.id, { title: d.t, description: d.m }]));

// Maillage interne : prestations de la page « Services » liées à chaque métier.
export const newSpecialtyLinks: Record<string, [string, string, string][]> = Object.fromEntries(defs.map(d => [d.id, d.rel]));

// Texte alternatif descriptif des images (référencement Google Images).
export const newSpecialtyAlt: Record<string, string> = {
  ...Object.fromEntries(defs.map(d => [d.id, d.alt])),
  'platrerie-faux-plafonds': 'Plâtrier à Abidjan lissant un plafond en plâtre avec rosace et moulures dans une maison en construction',
  ferronnerie: 'Ferronnier à Abidjan meulant un cadre de portail en fer forgé dans un atelier de ferronnerie',
};
