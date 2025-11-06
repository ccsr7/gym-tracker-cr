"use client"

import { useEffect, useState } from "react"
import { getActiveRoutine, getExercises } from "@/lib/storage"
import type { Routine, Exercise } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, Calendar } from "lucide-react"
import Link from "next/link"
import { WorkoutSessionComponent } from "@/components/workout-session"

const DAYS_OF_WEEK = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

export default function HomePage() {
  const [activeRoutine, setActiveRoutine] = useState<Routine | null>(null)
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0)

  useEffect(() => {
    const routine = getActiveRoutine()
    const allExercises = getExercises()
    setActiveRoutine(routine)
    setExercises(allExercises)

    // Set current day of week (0 = Sunday, 1 = Monday, etc.)
    const today = new Date().getDay()
    // Convert to Monday = 0, Sunday = 6
    const mondayBasedDay = today === 0 ? 6 : today - 1
    setSelectedDayIndex(mondayBasedDay)
  }, [])

  if (!activeRoutine) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Dumbbell className="h-6 w-6 text-primary" />
              Bienvenido a tu Tracker de Gimnasio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              No tienes ninguna rutina activa. Crea una rutina para comenzar a entrenar.
            </p>
            <Link href="/routines">
              <Button className="w-full">Crear Rutina</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const selectedDay = activeRoutine.days[selectedDayIndex]

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
      {/* Active Routine Header */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            {activeRoutine.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Rutina de {activeRoutine.days.length} días</span>
          </div>
        </CardContent>
      </Card>

      {/* Days of Week Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Selecciona el Día</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {DAYS_OF_WEEK.map((day, index) => {
              const hasWorkout = index < activeRoutine.days.length
              const isSelected = index === selectedDayIndex
              return (
                <Button
                  key={day}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  className={`flex flex-col items-center gap-1 h-auto py-3 border-foreground ${!hasWorkout && "opacity-50"}`}
                  onClick={() => hasWorkout && setSelectedDayIndex(index)}
                  disabled={!hasWorkout}
                >
                  <span className="text-xs font-medium">{day.slice(0, 3)}</span>
                  {hasWorkout && (
                    <Badge variant="secondary" className="text-[10px] px-1 py-0 bg-foreground">
                      D{index + 1}
                    </Badge>
                  )}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Selected Day Workout */}
      {selectedDay && (
        <Card>
          <CardHeader>
            <CardTitle>{selectedDay.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedDay.exercises.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No hay ejercicios para este día</p>
            ) : (
              <div className="space-y-3">
                {selectedDay.exercises
                  .sort((a, b) => a.order - b.order)
                  .map((ex) => {
                    const exercise = exercises.find((e) => e.id === ex.exerciseId)
                    if (!exercise) return null

                    return (
                      <div key={ex.exerciseId} className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                        {exercise.imageUrl && (
                          <img
                            src={exercise.imageUrl || "/placeholder.svg"}
                            alt={exercise.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        )}
                        <div className="flex-1">
                          <h4 className="font-medium">{exercise.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {ex.targetSets} series × {ex.targetReps} reps
                          </p>
                          {ex.isBiserie && (
                            <Badge variant="secondary" className="mt-1">
                              Biserie
                            </Badge>
                          )}
                        </div>
                      </div>
                    )
                  })}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Start Workout */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Comenzar Entrenamiento</CardTitle>
        </CardHeader>
        <CardContent>
          <WorkoutSessionComponent preselectedDay={selectedDay} />
        </CardContent>
      </Card>
    </div>
  )
}
