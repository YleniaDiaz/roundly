import { connection } from "next/server";

import type {
  Api,
  Coach,
  CoachDetail,
  DailyAvailability,
  Review,
  Service,
} from "./types";

const coaches: Coach[] = [
  {
    id: "laura-medina",
    name: "Laura Medina",
    disciplines: ["BJJ", "Judo"],
    area: "Las Palmas",
    hourPrice: 30,
    score: 4.9,
    reviewsCount: 32,
    verified: true,
  },
  {
    id: "dani-suarez",
    name: "Dani Suárez",
    disciplines: ["Boxeo", "Kickboxing"],
    area: "Telde",
    hourPrice: 25,
    score: 4.7,
    reviewsCount: 18,
    verified: true,
  },
  {
    id: "yeray-cabrera",
    name: "Yeray Cabrera",
    disciplines: ["Muay Thai", "MMA"],
    area: "Maspalomas",
    hourPrice: 35,
    score: 4.8,
    reviewsCount: 41,
    verified: false,
  },
  {
    id: "nuria-perez",
    name: "Nuria Pérez",
    disciplines: ["Boxeo"],
    area: "Las Palmas",
    hourPrice: 28,
    score: 5.0,
    reviewsCount: 9,
    verified: true,
  },
  {
    id: "adrian-ojeda",
    name: "Adrián Ojeda",
    disciplines: ["Judo", "BJJ"],
    area: "Vecindario",
    hourPrice: 22,
    score: 4.6,
    reviewsCount: 14,
    verified: true,
  },
  {
    id: "sara-quintana",
    name: "Sara Quintana",
    disciplines: ["Kickboxing", "Muay Thai"],
    area: "Arucas",
    hourPrice: 27,
    score: 4.8,
    reviewsCount: 21,
    verified: false,
  },
];

const extras: Record<
  string,
  Pick<CoachDetail, "bio" | "languages" | "experience">
> = {
  "laura-medina": {
    bio: "Especializada en trabajo de suelo y defensa personal. Sus clases privadas se adaptan a tu nivel, tanto si empiezas como si preparas una competición.",
    languages: ["Español", "Inglés"],
    experience: [
      "Cinturón marrón de BJJ",
      "10 años enseñando",
      "Competidora en el circuito canario",
    ],
  },
  "dani-suarez": {
    bio: "Entrenador de boxeo y kickboxing con enfoque técnico. Trabaja con principiantes, con quien busca ponerse en forma y con competidores amateur.",
    languages: ["Español"],
    experience: ["8 años como entrenador", "Preparador de amateurs"],
  },
};

const defaults = {
  bio: "Entrenador con experiencia en clases privadas y grupos reducidos. Adapta cada sesión a tus objetivos.",
  languages: ["Español"],
  experience: ["Más de 5 años enseñando"],
};

function servicesOf(c: Coach): Service[] {
  return [
    {
      id: "s1",
      title: "Clase privada 1 a 1",
      durationMin: 60,
      price: c.hourPrice,
      description: "Trabajo personalizado según tu nivel y tus objetivos.",
    },
    {
      id: "s2",
      title: "Pack de 5 clases",
      durationMin: 60,
      price: Math.round(c.hourPrice * 5 * 0.9),
      description: "Cinco sesiones con un 10 % de descuento.",
    },
  ];
}

const reviews: Review[] = [
  {
    author: "Marta R.",
    rating: 5,
    date: "2026-11-20",
    text: "Muy buena explicando, y se nota que se preocupa de que aprendas bien.",
  },
  {
    author: "Carlos T.",
    rating: 5,
    date: "2026-11-02",
    text: "Vine de vacaciones y me adaptó la clase a mi nivel. Repetiré.",
  },
  {
    author: "Elena G.",
    rating: 4,
    date: "2026-10-15",
    text: "Clases bien planteadas y puntual. Muy recomendable.",
  },
];

function availability(): DailyAvailability[] {
  const today = new Date();
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return {
      date: d.toISOString().slice(0, 10),
      hours: i % 2 === 0 ? ["10:00", "17:00", "19:00"] : ["09:00", "18:30"],
    };
  });
}

export const mockApi: Api = {
  async getHighlightsCoaches() {
    return coaches.slice(0, 4);
  },

  async getCoaches({ discipline, area, order } = {}) {
    const result = coaches.filter(
      (c) =>
        (!discipline || c.disciplines.some((d) => d === discipline)) &&
        (!area || c.area === area),
    );
    return result.sort((a, b) =>
      order === "price" ? a.hourPrice - b.hourPrice : b.score - a.score,
    );
  },

  async getCoach(id) {
    await connection(); // indica que esto se calcula por petición, no al prerenderizar
    const coach = coaches.find((c) => c.id === id);
    if (!coach) return null;
    return {
      ...coach,
      ...(extras[id] ?? defaults),
      services: servicesOf(coach),
      reviews: reviews,
      availability: availability(),
    };
  },

  async getUpcomingEvents() {
    return [
      {
        id: "e1",
        title: "Seminario de defensas de guardia",
        coachName: "Laura Medina",
        discipline: "BJJ",
        area: "Las Palmas",
        date: "2026-12-19T10:00:00",
        price: 20,
        availableSpots: 6,
        totalSpots: 20,
      },
      {
        id: "e2",
        title: "Sparring técnico de boxeo",
        coachName: "Dani Suárez",
        discipline: "Boxeo",
        area: "Telde",
        date: "2026-12-27T18:00:00",
        price: 15,
        availableSpots: 12,
        totalSpots: 16,
      },
      {
        id: "e3",
        title: "Training camp de Muay Thai (fin de semana)",
        coachName: "Yeray Cabrera",
        discipline: "Muay Thai",
        area: "Maspalomas",
        date: "2027-01-09T09:30:00",
        price: 60,
        availableSpots: 3,
        totalSpots: 12,
      },
    ];
  },
};
