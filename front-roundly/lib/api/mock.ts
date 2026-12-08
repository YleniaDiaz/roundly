import type { Api } from "./types";

export const mockApi: Api = {
  async getHighlightsCoaches() {
    return [
      {
        id: "laura-medina",
        name: "Laura Medina",
        disciplines: ["BJJ", "Judo"],
        area: "Las Palmas",
        hourPrice: 30,
        score: 4.9,
        reviews: 32,
        verified: true,
      },
      {
        id: "dani-suarez",
        name: "Dani Suárez",
        disciplines: ["Boxeo", "Kickboxing"],
        area: "Telde",
        hourPrice: 25,
        score: 4.7,
        reviews: 18,
        verified: true,
      },
      {
        id: "yeray-cabrera",
        name: "Yeray Cabrera",
        disciplines: ["Muay Thai", "MMA"],
        area: "Maspalomas",
        hourPrice: 35,
        score: 4.8,
        reviews: 41,
        verified: false,
      },
      {
        id: "nuria-perez",
        name: "Nuria Pérez",
        disciplines: ["Boxeo"],
        area: "Las Palmas",
        hourPrice: 28,
        score: 5.0,
        reviews: 9,
        verified: true,
      },
    ];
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
