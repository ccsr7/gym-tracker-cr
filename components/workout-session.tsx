"use client"

import { useState, useEffect } from "react"
import { Plus, Save, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ExerciseLogger } from "@/components/exercise-logger"
import { getExercises, addWorkout } from "@/lib/storage"
import type { Exercise, ExerciseLog, WorkoutSession, RoutineDay } from "@/lib/types"

interface WorkoutSessionProps {
  preselectedDay?: RoutineDay
}

export function WorkoutSessionComponent({ preselectedDay }: WorkoutSessionProps) {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [session, setSession] = useState<WorkoutSession>({
    id: `workout-${Date.now()}`,
    date: new Date().toISOString(),
    exercises: [],
  })
  const [startTime] = useState(Date.now())
  const [showExerciseSelector, setShowExerciseSelector] = useState(false)

  useEffect(() => {
    const allExercises = getExercises()
    setExercises(allExercises)

    if (preselectedDay && preselectedDay.exercises.length > 0) {
      const preloadedExercises: ExerciseLog[] = preselectedDay.exercises
        .sort((a, b) => a.order - b.order)
        .map((ex, index) => ({
          id: `log-${Date.now()}-${index}`,
          exerciseId: ex.exerciseId,
          sets: Array.from({ length: ex.targetSets }, (_, i) => ({
            id: `set-${Date.now()}-${index}-${i}`,
            reps: ex.targetReps,
            weight: 0,
            completed: false,
          })),
          isBiserie: ex.isBiserie,
          biseriePartner: ex.biseriePartner,
          order: ex.order,
        }))

      setSession({
        id: `workout-${Date.now()}`,
        date: new Date().toISOString(),
        exercises: preloadedExercises,
      })
    }
  }, [preselectedDay])

  const addExerciseToSession = (exercise: Exercise) => {
    const newLog: ExerciseLog = {
      id: `log-${Date.now()}`,
      exerciseId: exercise.id,
      sets: [
        {
          id: `set-${Date.now()}-1`,
          reps: 0,
          weight: 0,
          completed: false,
        },
        {
          id: `set-${Date.now()}-2`,
          reps: 0,
          weight: 0,
          completed: false,
        },
        {
          id: `set-${Date.now()}-3`,
          reps: 0,
          weight: 0,
          completed: false,
        },
        {
          id: `set-${Date.now()}-4`,
          reps: 0,
          weight: 0,
          completed: false,
        },
      ],
      isBiserie: false,
      order: session.exercises.length,
    }
    setSession({ ...session, exercises: [...session.exercises, newLog] })
    setShowExerciseSelector(false)
  }

  const updateExerciseLog = (logId: string, updates: Partial<ExerciseLog>) => {
    const updatedExercises = session.exercises.map((log) => (log.id === logId ? { ...log, ...updates } : log))
    setSession({ ...session, exercises: updatedExercises })
  }

  const removeExerciseLog = (logId: string) => {
    const updatedExercises = session.exercises.filter((log) => log.id !== logId)
    setSession({ ...session, exercises: updatedExercises })
  }

  const saveWorkout = () => {
    const duration = Math.round((Date.now() - startTime) / 60000) // minutes
    const completedSession = { ...session, duration }
    addWorkout(completedSession)
    alert("Entrenamiento guardado correctamente")
    // Reset session
    setSession({
      id: `workout-${Date.now()}`,
      date: new Date().toISOString(),
      exercises: [],
    })
  }

  const getExerciseById = (id: string) => exercises.find((e) => e.id === id)

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">Entrenamiento de Hoy</h2>
              <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString("es-ES")}</p>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-sm">En progreso</span>
            </div>
          </div>

          {session.exercises.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="mb-4">No hay ejercicios en esta sesión</p>
              <Button onClick={() => setShowExerciseSelector(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Añadir Ejercicio
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-4">
                {session.exercises.map((log) => {
                  const exercise = getExerciseById(log.exerciseId)
                  if (!exercise) return null
                  return (
                    <ExerciseLogger
                      key={log.id}
                      exercise={exercise}
                      log={log}
                      onUpdate={(updates) => updateExerciseLog(log.id, updates)}
                      onRemove={() => removeExerciseLog(log.id)}
                      isBiserie={log.isBiserie}
                    />
                  )
                })}
              </div>

              <Button onClick={() => setShowExerciseSelector(true)} variant="outline" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Añadir Ejercicio
              </Button>
            </>
          )}

          {session.exercises.length > 0 && (
            <div className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Notas de la sesión</label>
                <Textarea
                  placeholder="Cómo te has sentido, nivel de fatiga..."
                  value={session.notes || ""}
                  onChange={(e) => setSession({ ...session, notes: e.target.value })}
                  rows={3}
                />
              </div>

              <Button onClick={saveWorkout} className="w-full" size="lg">
                <Save className="h-4 w-4 mr-2" />
                Guardar Entrenamiento
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {showExerciseSelector && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Seleccionar Ejercicio</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
              {exercises.map((exercise) => (
                <Button
                  key={exercise.id}
                  variant="outline"
                  className="justify-start h-auto p-4 bg-transparent"
                  onClick={() => addExerciseToSession(exercise)}
                >
                  <div className="text-left">
                    <div className="font-medium">{exercise.name}</div>
                    <div className="text-xs text-muted-foreground">{exercise.muscleGroups.join(", ")}</div>
                  </div>
                </Button>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4" onClick={() => setShowExerciseSelector(false)}>
              Cancelar
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
