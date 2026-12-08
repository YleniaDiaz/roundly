export const DISCIPLINES = [
  "BJJ",
  "Boxeo",
  "Muay Thai",
  "MMA",
  "Kickboxing",
  "Judo",
] as const;

export type Discipline = (typeof DISCIPLINES)[number];

export const AREAS = [
  "Las Palmas",
  "Telde",
  "Vecindario",
  "Maspalomas",
  "Arucas",
] as const;

export type Area = (typeof AREAS)[number];

export interface Coach {
  id: string;
  name: string;
  disciplines: Discipline[];
  area: Area;
  hourPrice: number;
  score: number;
  reviews: number;
  verified: boolean;
}

export interface Event {
  id: string;
  title: string;
  coachName: string;
  discipline: Discipline;
  area: Area;
  date: string; // ISO
  price: number;
  availableSpots: number;
  totalSpots: number;
}

export interface Api {
  getHighlightsCoaches(): Promise<Coach[]>;
  getUpcomingEvents(): Promise<Event[]>;
}
