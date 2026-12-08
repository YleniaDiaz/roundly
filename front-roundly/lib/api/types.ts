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
  reviewsCount: number;
  verified: boolean;
}

export interface TrainingEvent {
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

export interface CoachesFilters {
  discipline?: string;
  area?: string;
  order?: "rating" | "price";
}

export interface Service {
  id: string;
  title: string;
  description: string;
  durationMin: number;
  price: number;
}

export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string; // ISO
}

export interface DailyAvailability {
  date: string; // "2026-12-14"
  hours: string[]; // ["10:00", "17:00"]
}

export interface CoachDetail extends Coach {
  bio: string;
  languages: string[];
  experience: string[];
  services: Service[];
  reviews: Review[];
  availability: DailyAvailability[];
}

export interface Api {
  getHighlightsCoaches(): Promise<Coach[]>;
  getCoaches(filters?: CoachesFilters): Promise<Coach[]>;
  getCoach(id: string): Promise<CoachDetail | null>;
  getUpcomingEvents(): Promise<TrainingEvent[]>;
}
