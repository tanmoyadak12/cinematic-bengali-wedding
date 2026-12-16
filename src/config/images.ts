
export interface ImageDef {
  base: string;
  portrait?: string;
  preview?: string;
}

const L = (id: string, file: string) =>
  `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop`;

const LOCAL = (file: string) =>
  `${import.meta.env.BASE_URL}images/${file}`;

export const IMG: Record<string, ImageDef> = {
  bride: {
    base: LOCAL('bride.jpeg'),
    portrait: LOCAL('bride.jpeg'),
    preview: LOCAL('bride.jpeg'),
  },

  groom: {
    base: LOCAL('groom.jpg'),
    portrait: LOCAL('groom.jpg'),
    preview: LOCAL('groom.jpg'),
  },

  couple: {
    base: LOCAL('couple.jpeg'),
    portrait: LOCAL('couple.jpeg'),
    preview: LOCAL('couple.jpeg'),
  },

  biye: {
    base: LOCAL('biye.jpg'),
    preview: LOCAL('biye.jpg'),
  },

  mehndi: {
    base: LOCAL('mehndi.jpg'),
    preview: LOCAL('mehndi.jpg'),
  },

  gayeHolud: {
    base: LOCAL('Gaye%20holud.jpg'),
    preview: LOCAL('Gaye%20holud.jpg'),
  },

  boubhat: {
    base: LOCAL('boubhat.jpg'),
    preview: LOCAL('boubhat.jpg'),
  },

  reception: {
    base: LOCAL('reception.jpg'),
    preview: LOCAL('reception.jpg'),
  },

  aiburo: {
    base: LOCAL('aiburo.jpg'),
    preview: LOCAL('aiburo.jpg'),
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
    base: LOCAL('nibedon.jpg'),
    preview: LOCAL('nibedon.jpg'),
  },

  ashben: {
    base: LOCAL('ashben.jpg'),
    preview: LOCAL('ashben.jpg'),
  },
};

export const resolvePhoto = (
  key: string,
  size: 'base' | 'preview' | 'portrait' = 'base'
) => {
  const def = IMG[key];
  if (!def) return '';

  return size === 'base'
    ? def.base
    : size === 'portrait'
      ? def.portrait || def.preview || def.base
      : def.preview || def.portrait || def.base;
};
