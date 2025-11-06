// Client-side storage utilities using localStorage

import type { Exercise, WorkoutSession, Routine, OneRepMax } from "./types"

const STORAGE_KEYS = {
  EXERCISES: "gym-tracker-exercises",
  WORKOUTS: "gym-tracker-workouts",
  ROUTINES: "gym-tracker-routines",
  ONE_REP_MAXES: "gym-tracker-1rm",
} as const

// Generic storage functions
function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue

  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error)
    return defaultValue
  }
}

function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error)
  }
}

// Exercise storage
export function getExercises(): Exercise[] {
  return getFromStorage<Exercise[]>(STORAGE_KEYS.EXERCISES, [])
}

export function saveExercises(exercises: Exercise[]): void {
  saveToStorage(STORAGE_KEYS.EXERCISES, exercises)
}

export function addExercise(exercise: Exercise): void {
  const exercises = getExercises()
  exercises.push(exercise)
  saveExercises(exercises)
}

export function updateExercise(id: string, updates: Partial<Exercise>): void {
  const exercises = getExercises()
  const index = exercises.findIndex((e) => e.id === id)
  if (index !== -1) {
    exercises[index] = { ...exercises[index], ...updates }
    saveExercises(exercises)
  }
}

// Workout storage
export function getWorkouts(): WorkoutSession[] {
  return getFromStorage<WorkoutSession[]>(STORAGE_KEYS.WORKOUTS, [])
}

export function saveWorkouts(workouts: WorkoutSession[]): void {
  saveToStorage(STORAGE_KEYS.WORKOUTS, workouts)
}

export function addWorkout(workout: WorkoutSession): void {
  const workouts = getWorkouts()
  workouts.push(workout)
  saveWorkouts(workouts)
}

export function updateWorkout(id: string, updates: Partial<WorkoutSession>): void {
  const workouts = getWorkouts()
  const index = workouts.findIndex((w) => w.id === id)
  if (index !== -1) {
    workouts[index] = { ...workouts[index], ...updates }
    saveWorkouts(workouts)
  }
}

// Routine storage
export function getRoutines(): Routine[] {
  return getFromStorage<Routine[]>(STORAGE_KEYS.ROUTINES, [])
}

export function saveRoutines(routines: Routine[]): void {
  saveToStorage(STORAGE_KEYS.ROUTINES, routines)
}

export function addRoutine(routine: Routine): void {
  const routines = getRoutines()
  routines.push(routine)
  saveRoutines(routines)
}

export function updateRoutine(id: string, updates: Partial<Routine>): void {
  const routines = getRoutines()
  const index = routines.findIndex((r) => r.id === id)
  if (index !== -1) {
    routines[index] = { ...routines[index], ...updates }
    saveRoutines(routines)
  }
}

export function deleteRoutine(id: string): void {
  const routines = getRoutines()
  const filteredRoutines = routines.filter((r) => r.id !== id)
  saveRoutines(filteredRoutines)
}

export function getActiveRoutine(): Routine | null {
  const routines = getRoutines()
  return routines.find((r) => r.isActive) || null
}

// One Rep Max storage
export function getOneRepMaxes(): OneRepMax[] {
  return getFromStorage<OneRepMax[]>(STORAGE_KEYS.ONE_REP_MAXES, [])
}

export function saveOneRepMaxes(maxes: OneRepMax[]): void {
  saveToStorage(STORAGE_KEYS.ONE_REP_MAXES, maxes)
}

export function updateOneRepMax(exerciseId: string, weight: number): void {
  const maxes = getOneRepMaxes()
  const index = maxes.findIndex((m) => m.exerciseId === exerciseId)
  const newMax: OneRepMax = {
    exerciseId,
    weight,
    date: new Date().toISOString(),
  }

  if (index !== -1) {
    maxes[index] = newMax
  } else {
    maxes.push(newMax)
  }

  saveOneRepMaxes(maxes)
}

export function getOneRepMax(exerciseId: string): OneRepMax | null {
  const maxes = getOneRepMaxes()
  return maxes.find((m) => m.exerciseId === exerciseId) || null
}
