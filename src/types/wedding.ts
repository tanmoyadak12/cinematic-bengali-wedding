export type SectionId =
  | 'cover'
  | 'titli'
  | 'soumyo'
  | 'gatachhora'
  | 'duibari'
  | 'onushthan'
  | 'nibedon'
  | 'dinkhon'
  | 'ashben';

export interface CoverConfig {
  invocation: string;
  preTitle: string;
  title: string;
  subtitle: string;
  weddingDate: string;
}

export interface PersonConfig {
  name: string;
  fullName: string;
  epithet: string;
  parents: string;
  family: string;
  quote: string;
  photo: string;
}

export interface FamilyConfig {
  id: string;
  title: string;
  familyName: string;
  house: string;
  landmark: string;
  address: string;
  mapsLink: string;
  photo: string;
}

export interface EventConfig {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  photo: string;
}

export interface InvitationConfig {
  greeting: string;
  paragraphs: string[];
  closing: string;
}

export interface ScheduleConfig {
  weddingDate: string;
  receptionDate: string;
  bengaliDate: string;
  englishDate: string;
  dayOfWeek: string;
  weddingTime: string;
  receptionDateTime: string;
  venue: string;
}

export interface FinaleConfig {
  title: string;
  subtitle: string;
  line: string;
  buttons: { label: string; target: string }[];
}

export interface WeddingConfig {
  cover: CoverConfig;
  bride: PersonConfig;
  groom: PersonConfig;
  couple: { photo: string };
  families: FamilyConfig[];
  events: EventConfig[];
  invitation: InvitationConfig;
  schedule: ScheduleConfig;
  finale: FinaleConfig;
}
