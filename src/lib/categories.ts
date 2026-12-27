import type { CategoryId, CategoryMeta, Lang } from './types';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'garbage',
    label_tl: 'Di-nakolektang Basura',
    label_en: 'Uncollected Garbage',
    desc_tl: 'Umapaw na basurahan o na-miss na koleksyon',
    desc_en: 'Overflowing bins or missed collection',
    color: '#9A3412',
    bg: '#FFEDD5',
    icon: 'trash',
  },
  {
    id: 'pothole',
    label_tl: 'Lubak / Sirang Kalsada',
    label_en: 'Pothole / Road Damage',
    desc_tl: 'Malalalim na lubak, bitak, o gumuho',
    desc_en: 'Road craters, cracks, or cave-ins',
    color: '#991B1B',
    bg: '#FEE2E2',
    icon: 'construction',
  },
  {
    id: 'streetlight',
    label_tl: 'Sirang Streetlight',
    label_en: 'Streetlight Outage',
    desc_tl: 'Madilim na kalye o kumukurap na ilaw',
    desc_en: 'Dark streets or flickering lamps',
    color: '#B45309',
    bg: '#FEF3C7',
    icon: 'lamp',
  },
  {
    id: 'drainage',
    label_tl: 'Baradong Kanal / Baha',
    label_en: 'Clogged Drainage',
    desc_tl: 'Baradong inlet, kanal, o pagbaha',
    desc_en: 'Blocked inlets, canals, or flooding',
    color: '#075985',
    bg: '#E0F2FE',
    icon: 'waves',
  },
  {
    id: 'dumping',
    label_tl: 'Ilegal na Tambak',
    label_en: 'Illegal Dumping',
    desc_tl: 'Itinambak na debris o tambak ng basura',
    desc_en: 'Dumped debris or waste piles',
    color: '#7C2D12',
    bg: '#FED7AA',
    icon: 'dump',
  },
  {
    id: 'signage',
    label_tl: 'Trapiko / Karatula',
    label_en: 'Traffic / Signage',
    desc_tl: 'Sirang sign o kupas na guhit sa kalsada',
    desc_en: 'Damaged signs or faded markings',
    color: '#3730A3',
    bg: '#E0E7FF',
    icon: 'sign',
  },
  {
    id: 'sidewalk',
    label_tl: 'Bangketa / Manhole',
    label_en: 'Sidewalk / Manhole',
    desc_tl: 'Basag na bangketa o bukas na manhole',
    desc_en: 'Broken walkways or open manholes',
    color: '#3F3F46',
    bg: '#F4F4F5',
    icon: 'footprints',
  },
  {
    id: 'other',
    label_tl: 'Ibang Isyung Bayan',
    label_en: 'Other Civic Issue',
    desc_tl: 'Puno, parke, o iba pang panganib',
    desc_en: 'Trees, parks, or other hazards',
    color: '#166534',
    bg: '#DCFCE7',
    icon: 'trees',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, CategoryMeta>;

export function getCategoryLabel(id: CategoryId, lang: Lang): string {
  const c = CATEGORY_MAP[id];
  return lang === 'tl' ? c.label_tl : c.label_en;
}

export function getCategoryDesc(id: CategoryId, lang: Lang): string {
  const c = CATEGORY_MAP[id];
  return lang === 'tl' ? c.desc_tl : c.desc_en;
}
