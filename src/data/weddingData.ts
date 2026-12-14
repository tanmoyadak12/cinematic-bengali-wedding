import rawConfig from '@/config/weddingConfig.json';
import { resolvePhoto } from '@/config/images';
import type {
  WeddingConfig,
  EventConfig,
  FamilyConfig,
  PersonConfig,
  FinaleConfig,
} from '@/types/wedding';

const config = rawConfig as unknown as WeddingConfig;

export const coverConfig = {
  ...config.cover,
  weddingDateIso: config.cover.weddingDate,
};

export const brideConfig: PersonConfig = {
  ...config.bride,
  photo: resolvePhoto(config.bride.photo),
};

export const groomConfig: PersonConfig = {
  ...config.groom,
  photo: resolvePhoto(config.groom.photo),
};

export const couplePhoto = resolvePhoto(config.couple.photo);

export const familyConfigs: FamilyConfig[] = config.families.map((f) => ({
  ...f,
  photo: resolvePhoto(f.photo),
}));

export const eventConfigs: EventConfig[] = config.events.map((e) => ({
  ...e,
  photo: resolvePhoto(e.photo),
}));

export const invitationConfig = {
  ...config.invitation,
  backgroundImage: resolvePhoto('nibedon', 'preview'),
};

export const scheduleConfig = config.schedule;

export const finaleConfig: FinaleConfig = {
  ...config.finale,
  buttons: config.finale.buttons.map((b) => ({
    ...b,
    target: b.target as FinaleConfig['buttons'][number]['target'],
  })),
};

export const finaleBackground = resolvePhoto('ashben', 'base');
export const finalePhotoAlt = resolvePhoto('ashben', 'preview');
