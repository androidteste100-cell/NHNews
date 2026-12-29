export interface RegionInfo {
  name: string;
  shortName: string;
  slug: RegionSlug;
  description: string;
}

export interface CityInfo {
  name: string;
  slug: string;
  region?: RegionSlug;
}

export const REGION_SLUGS = [
  'maceio-e-regiao-metropolitana',
  'arapiraca-e-agreste',
  'sertao',
  'litoral-norte-e-zona-da-mata',
  'litoral-sul-e-baixo-sao-francisco',
] as const;

export type RegionSlug = (typeof REGION_SLUGS)[number];

export const REGIONS: RegionInfo[] = [
  {
    name: 'Maceió e Região Metropolitana',
    shortName: 'Maceió e Região',
    slug: 'maceio-e-regiao-metropolitana',
    description:
      'Cobertura em tempo real da capital Maceió e dos municípios da Região Metropolitana de Alagoas.',
  },
  {
    name: 'Arapiraca e Agreste',
    shortName: 'Arapiraca e Agreste',
    slug: 'arapiraca-e-agreste',
    description:
      'Notícias de Arapiraca, Palmeira dos Índios e demais municípios do Agreste alagoano.',
  },
  {
    name: 'Sertão',
    shortName: 'Sertão',
    slug: 'sertao',
    description:
      'Acontecimentos de Santana do Ipanema, Delmiro Gouveia e de todo o Sertão de Alagoas.',
  },
  {
    name: 'Litoral Norte e Zona da Mata',
    shortName: 'Litoral Norte e Mata',
    slug: 'litoral-norte-e-zona-da-mata',
    description:
      'Informações de Maragogi, União dos Palmares, Litoral Norte e Zona da Mata alagoana.',
  },
  {
    name: 'Litoral Sul e Baixo São Francisco',
    shortName: 'Litoral Sul e São Francisco',
    slug: 'litoral-sul-e-baixo-sao-francisco',
    description:
      'Cobertura de Penedo, São Miguel dos Campos, Litoral Sul e Baixo São Francisco.',
  },
];

export const FEATURED_CITIES: CityInfo[] = [
  { name: 'Maceió', slug: 'maceio', region: 'maceio-e-regiao-metropolitana' },
  { name: 'Arapiraca', slug: 'arapiraca', region: 'arapiraca-e-agreste' },
  { name: 'Palmeira dos Índios', slug: 'palmeira-dos-indios', region: 'arapiraca-e-agreste' },
  { name: 'Santana do Ipanema', slug: 'santana-do-ipanema', region: 'sertao' },
  { name: 'Delmiro Gouveia', slug: 'delmiro-gouveia', region: 'sertao' },
  { name: 'União dos Palmares', slug: 'uniao-dos-palmares', region: 'litoral-norte-e-zona-da-mata' },
  { name: 'Penedo', slug: 'penedo', region: 'litoral-sul-e-baixo-sao-francisco' },
  { name: 'São Miguel dos Campos', slug: 'sao-miguel-dos-campos', region: 'litoral-sul-e-baixo-sao-francisco' },
  { name: 'Maragogi', slug: 'maragogi', region: 'litoral-norte-e-zona-da-mata' },
];

export function isValidRegionSlug(slug?: string | null): slug is RegionSlug {
  if (!slug) return false;
  return (REGION_SLUGS as readonly string[]).includes(slug.trim().toLowerCase());
}

export function getRegionBySlug(slug?: string | null): RegionInfo | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase();
  return REGIONS.find((region) => region.slug === normalized);
}

export function getCityBySlug(slug?: string | null): CityInfo | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase();
  return FEATURED_CITIES.find((city) => city.slug === normalized);
}

export function slugifyCity(value: string): string {
  return value
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatCitySlugLabel(slug: string): string {
  const prepositions = new Set(['da', 'de', 'do', 'das', 'dos', 'e']);
  return slug
    .trim()
    .toLowerCase()
    .split('-')
    .filter(Boolean)
    .map((word, index) => {
      if (index > 0 && prepositions.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}
