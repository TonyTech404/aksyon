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
    label_tl: 'Sirang Tubo / Leak',
    label_en: 'Water Leak / Pipe',
    desc_tl: 'Tumatagas na tubo, baha sa kalsada, o walang tubig',
    desc_en: 'Burst pipes, street leaks, or water supply issues',
    color: '#0E7490',
    bg: '#CFFAFE',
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

const EXTRA_LABELS: Record<CategoryId, { il: string; bi: string; desc_il: string; desc_bi: string }> = {
  garbage: {
    il: 'Di Nakolekta a Basura',
    bi: 'Wala Makolekta nga Basura',
    desc_il: 'Napno a basurahan wenno di naala a basura',
    desc_bi: 'Nag-awas nga basurahan o wala na-collect',
  },
  pothole: {
    il: 'Abut / Dadael a Kalsada',
    bi: 'Lungag / Guba nga Dalan',
    desc_il: 'Adalem nga abut, rengngat, wenno nargaay',
    desc_bi: 'Lalom nga lungag, liki, o nahugno',
  },
  streetlight: {
    il: 'Dadael a Streetlight',
    bi: 'Guba nga Streetlight',
    desc_il: 'Nasipnget a kalsada wenno agkiddem a silaw',
    desc_bi: 'Ngitngit nga dalan o nagkidlap nga suga',
  },
  drainage: {
    il: 'Nasera a Kanal / Layus',
    bi: 'Bara nga Kanal / Baha',
    desc_il: 'Nasera a kanal wenno aglayus no agtudo',
    desc_bi: 'Barado nga drainage o nagbaha',
  },
  dumping: {
    il: 'Dadael a Tubo / Leak',
    bi: 'Guba nga Tubo / Leak',
    desc_il: 'Agtultuloy nga agayus a tubo wenno awan danum',
    desc_bi: 'Nagtulo nga tubo o walay agas nga tubig',
  },
  signage: {
    il: 'Trapiko / Karatula',
    bi: 'Traffic / Signage',
    desc_il: 'Dadael a sign wenno pukaw a linia ti kalsada',
    desc_bi: 'Guba nga sign o hanap nga linya sa dalan',
  },
  sidewalk: {
    il: 'Bangketa / Manhole',
    bi: 'Sidewalk / Manhole',
    desc_il: 'Naburak a bangketa wenno nakalukat a manhole',
    desc_bi: 'Guba nga sidewalk o abli nga manhole',
  },
  other: {
    il: 'Sabali a Problema',
    bi: 'Ubang Problema',
    desc_il: 'Kayo, parke, wenno sabali a peggad',
    desc_bi: 'Kahoy, parke, o ubang kuyaw',
  },
};

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, CategoryMeta>;

export function getCategoryLabel(id: CategoryId, lang: Lang): string {
  const c = CATEGORY_MAP[id];
  if (lang === 'il') return EXTRA_LABELS[id].il;
  if (lang === 'bi') return EXTRA_LABELS[id].bi;
  return lang === 'tl' ? c.label_tl : c.label_en;
}

export function getCategoryDesc(id: CategoryId, lang: Lang): string {
  const c = CATEGORY_MAP[id];
  if (lang === 'il') return EXTRA_LABELS[id].desc_il;
  if (lang === 'bi') return EXTRA_LABELS[id].desc_bi;
  return lang === 'tl' ? c.desc_tl : c.desc_en;
}
