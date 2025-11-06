"use client"

import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProgressChart } from "@/components/progress-chart"
import { WorkoutHistory } from "@/components/workout-history"
import { getWorkouts, getExercises } from "@/lib/storage"
import type { WorkoutSession, Exercise } from "@/lib/types"

export default function ProgressPage() {
  const [workouts, setWorkouts] = useState<WorkoutSession[]>([])
  const [exercises, setExercises] = useState<Exercise[]>([])

  useEffect(() => {
    setWorkouts(getWorkouts())
    setExercises(getExercises())
  }, [])

  // Get unique exercises that have been logged
  const loggedExercises = Array.from(
    new Set(workouts.flatMap((workout) => workout.exercises.map((ex) => ex.exerciseId))),
  )
    .map((id) => exercises.find((ex) => ex.id === id))
    .filter((ex) => ex !== undefined) as Exercise[]

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-balance">Progreso y Estadísticas</h1>
        <p className="text-muted-foreground text-lg">Visualiza tu evolución y historial de entrenamientos</p>
      </div>

      <Tabs defaultValue="charts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="charts">Gráficas</TabsTrigger>
          <TabsTrigger value="history">Historial</TabsTrigger>
        </TabsList>

        <TabsContent value="charts" className="space-y-6">
          {loggedExercises.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>Completa algunos entrenamientos para ver tu progreso</p>
            </div>
          ) : (
            loggedExercises.map((exercise) => (
              <ProgressChart
                key={exercise.id}
                exerciseId={exercise.id}
                exerciseName={exercise.name}
                workouts={workouts}
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="history">
          <WorkoutHistory workouts={workouts} exercises={exercises} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
