export interface ImageDef {
  base: string;
  portrait?: string;
  preview?: string;
}

const P = (id: string, file: string) =>
  `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&w=940&h=1250&fit=crop`;

const L = (id: string, file: string) =>
  `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop`;

export const IMG: Record<string, ImageDef> = {
  bride: {
    base: P('18700114', 'pexels-photo-18700114.jpeg'),
    portrait: P('25225117', 'pexels-photo-25225117.jpeg'),
    preview: P('7669983', 'pexels-photo-7669983.jpeg'),
  },
  groom: {
    base: P('33049965', 'pexels-photo-33049965.jpeg'),
    portrait: P('32379178', 'pexels-photo-32379178.jpeg'),
    preview: P('33049966', 'pexels-photo-33049966.jpeg'),
  },
  couple: {
    base: L('38295675', 'pexels-photo-38295675.jpeg'),
    portrait: L('12968722', 'pexels-photo-12968722.jpeg'),
    preview: L('16151770', 'pexels-photo-16151770.jpeg'),
  },
  biye: {
    base: L('14819849', 'pexels-photo-14819849.jpeg'),
    preview: L('31002342', 'pexels-photo-31002342.jpeg'),
  },
  mehndi: {
    base: L('41254857', 'pexels-photo-41254857.jpeg'),
    preview: L('5776642', 'pexels-photo-5776642.jpeg'),
  },
  gayeHolud: {
    base: L('33078527', 'pexels-photo-33078527.jpeg'),
    preview: L('19143015', 'pexels-photo-19143015.jpeg'),
  },
  boubhat: {
    base: L('16583019', 'pexels-photo-16583019.jpeg'),
    preview: L('16583021', 'pexels-photo-16583021.jpeg'),
  },
  reception: {
    base: L('19613662', 'pexels-photo-19613662.jpeg'),
    preview: L('14819842', 'pexels-photo-14819842.jpeg'),
  },
  aiburo: {
    base: L('5695615', 'pexels-photo-5695615.jpeg'),
    preview: L('34484975', 'pexels-photo-34484975.jpeg'),
  },
  brideHome: {
    base: L('36394965', 'pexels-photo-36394965.jpeg'),
    preview: L('29928531', 'pexels-photo-29928531.jpeg'),
  },
  groomHome: {
    base: L('32261831', 'pexels-photo-32261831.jpeg'),
    preview: L('17935378', 'pexels-photo-17935378.jpeg'),
  },
  nibedon: {
    base: L('40538381', 'pexels-photo-40538381.jpeg'),
    preview: L('36652869', 'pexels-photo-36652869.jpeg'),
  },
  ashben: {
    base: 'https://images.pexels.com/photos/35560525/pexels-photo-35560525.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&fit=crop',
    preview: 'https://images.pexels.com/photos/38843445/pexels-photo-38843445.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
  },
};

export const resolvePhoto = (key: string, size: 'base' | 'preview' | 'portrait' = 'base') => {
  const def = IMG[key];
  if (!def) return '';
  return size === 'base' ? def.base : def.preview || def.portrait || def.base;
};
