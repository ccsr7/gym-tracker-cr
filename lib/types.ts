// Core data types for the gym workout tracker

export type MuscleGroup =
  | "pecho"
  | "espalda"
  | "hombros"
  | "biceps"
  | "triceps"
  | "piernas"
  | "gluteos"
  | "abdominales"
  | "cardio"

export interface Exercise {
  id: string
  name: string
  muscleGroups: MuscleGroup[]
  imageUrl?: string
  videoUrl?: string
  description?: string
}

export interface WorkoutSet {
  id: string
  reps: number
  weight: number
  completed: boolean
  rpe?: number // Rate of Perceived Exertion (1-10)
}

export interface ExerciseLog {
  id: string
  exerciseId: string
  sets: WorkoutSet[]
  notes?: string
  isBiserie: boolean
  biseriePartner?: string // ID of the paired exercise in a superset
  order: number
}

export interface WorkoutSession {
  id: string
  date: string
  routineId?: string
  exercises: ExerciseLog[]
  notes?: string
  duration?: number // in minutes
  fatigue?: number // 1-10 scale
}

export interface RoutineDay {
  id: string
  name: string // e.g., "Día 1: Pecho y Tríceps"
  exercises: {
    exerciseId: string
    targetSets: number
    targetReps: number
    isBiserie: boolean
    biseriePartner?: string
    order: number
  }[]
}

export interface Routine {
  id: string
  name: string
  days: RoutineDay[]
  createdAt: string
  isActive: boolean
}

export interface OneRepMax {
  exerciseId: string
  weight: number
  date: string
}

export interface ProgressData {
  exerciseId: string
  history: {
    date: string
    maxWeight: number
    totalVolume: number // sets * reps * weight
  }[]
}
