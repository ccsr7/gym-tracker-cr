// Initial exercise data to populate the app

import type { Exercise } from "./types"

export const INITIAL_EXERCISES: Exercise[] = [
  // Pecho
  {
    id: "bench-press",
    name: "Press de Banca",
    muscleGroups: ["pecho", "triceps", "hombros"],
    imageUrl: "/bench-press-exercise.png",
  },
  {
    id: "incline-press",
    name: "Press Inclinado",
    muscleGroups: ["pecho", "hombros"],
    imageUrl: "/incline-bench-press.png",
  },
  {
    id: "chest-fly",
    name: "Aperturas con Mancuernas",
    muscleGroups: ["pecho"],
    imageUrl: "/dumbbell-chest-fly.jpg",
  },
  {
    id: "smith-flat-press",
    name: "Press Plano en Smith",
    muscleGroups: ["pecho", "triceps"],
    imageUrl: "/smith-flat-press.png",
  },
  {
    id: "smith-incline-press",
    name: "Press Inclinado en Smith",
    muscleGroups: ["pecho", "hombros"],
    imageUrl: "/smith-incline-press.png",
  },
  {
    id: "incline-dumbbell-fly",
    name: "Aperturas Inclinadas con Mancuernas",
    muscleGroups: ["pecho"],
    imageUrl: "/incline-dumbbell-fly.png",
  },

  // Espalda
  {
    id: "deadlift",
    name: "Peso Muerto",
    muscleGroups: ["espalda", "piernas", "gluteos"],
    imageUrl: "/deadlift-exercise.png",
  },
  {
    id: "pull-up",
    name: "Dominadas",
    muscleGroups: ["espalda", "biceps"],
    imageUrl: "/pull-up-exercise.png",
  },
  {
    id: "barbell-row",
    name: "Remo con Barra",
    muscleGroups: ["espalda", "biceps"],
    imageUrl: "/barbell-row.png",
  },
  {
    id: "seal-row",
    name: "Remo Foca",
    muscleGroups: ["espalda"],
    imageUrl: "/seal-row.png",
  },
  {
    id: "t-bar-row",
    name: "Remo en Barra T",
    muscleGroups: ["espalda", "biceps"],
    imageUrl: "/t-bar-row.png",
  },
  {
    id: "single-arm-pulldown",
    name: "Polea Alta a Un Brazo",
    muscleGroups: ["espalda"],
    imageUrl: "/single-arm-pulldown.png",
  },
  {
    id: "triangle-pulldown",
    name: "Polea Alta con Triángulo",
    muscleGroups: ["espalda"],
    imageUrl: "/triangle-pulldown.png",
  },
  {
    id: "pronated-pulldown",
    name: "Polea Alta Toma Prona",
    muscleGroups: ["espalda"],
    imageUrl: "/pronated-pulldown.png",
  },

  // Hombros
  {
    id: "overhead-press",
    name: "Press Militar",
    muscleGroups: ["hombros", "triceps"],
    imageUrl: "/overhead-press.png",
  },
  {
    id: "lateral-raise",
    name: "Elevaciones Laterales",
    muscleGroups: ["hombros"],
    imageUrl: "/lateral-raise-exercise.png",
  },
  {
    id: "arnold-press",
    name: "Press Arnold con Mancuernas",
    muscleGroups: ["hombros"],
    imageUrl: "/arnold-press.png",
  },
  {
    id: "smith-military-press",
    name: "Press Militar en Smith",
    muscleGroups: ["hombros", "triceps"],
    imageUrl: "/smith-military-press.png",
  },

  // Brazos
  {
    id: "barbell-curl",
    name: "Curl con Barra",
    muscleGroups: ["biceps"],
    imageUrl: "/barbell-bicep-curl.jpg",
  },
  {
    id: "tricep-dips",
    name: "Fondos en Paralelas",
    muscleGroups: ["triceps", "pecho"],
    imageUrl: "/tricep-dips.png",
  },
  {
    id: "cable-tricep-pushdown",
    name: "Trícep en Polea",
    muscleGroups: ["triceps"],
    imageUrl: "/cable-tricep-pushdown.png",
  },

  // Piernas
  {
    id: "squat",
    name: "Sentadilla",
    muscleGroups: ["piernas", "gluteos"],
    imageUrl: "/barbell-squat.png",
  },
  {
    id: "leg-press",
    name: "Prensa de Piernas",
    muscleGroups: ["piernas", "gluteos"],
    imageUrl: "/leg-press-machine.jpg",
  },
  {
    id: "leg-curl",
    name: "Curl Femoral",
    muscleGroups: ["piernas"],
    imageUrl: "/leg-curl-machine.jpg",
  },
  {
    id: "hack-squat",
    name: "Sentadilla Hack",
    muscleGroups: ["piernas", "gluteos"],
    imageUrl: "/hack-squat.png",
  },
  {
    id: "nordic-curl",
    name: "Caída Nórdica",
    muscleGroups: ["piernas"],
    imageUrl: "/nordic-curl.png",
  },
  {
    id: "hamstring-curl-machine",
    name: "Camilla Isquios",
    muscleGroups: ["piernas"],
    imageUrl: "/hamstring-curl-machine.png",
  },
  {
    id: "leg-extension",
    name: "Sillón de Cuádricep",
    muscleGroups: ["piernas"],
    imageUrl: "/leg-extension.png",
  },

  // Abdominales
  {
    id: "plank",
    name: "Plancha",
    muscleGroups: ["abdominales"],
    imageUrl: "/plank-exercise.png",
  },
  {
    id: "crunches",
    name: "Abdominales",
    muscleGroups: ["abdominales"],
    imageUrl: "/crunches-exercise.png",
  },
]
