"use client"

import { useState } from "react"
import { Clock, Dumbbell } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import type { WorkoutSession, Exercise } from "@/lib/types"

interface WorkoutHistoryProps {
  workouts: WorkoutSession[]
  exercises: Exercise[]
}

export function WorkoutHistory({ workouts, exercises }: WorkoutHistoryProps) {
  const [openWorkouts, setOpenWorkouts] = useState<Set<string>>(new Set())

  const toggleWorkout = (id: string) => {
    const newOpen = new Set(openWorkouts)
    if (newOpen.has(id)) {
      newOpen.delete(id)
    } else {
      newOpen.add(id)
    }
    setOpenWorkouts(newOpen)
  }

  const getExerciseName = (exerciseId: string) => {
    return exercises.find((e) => e.id === exerciseId)?.name || "Ejercicio desconocido"
  }

  const sortedWorkouts = [...workouts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  if (workouts.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center text-muted-foreground">
          <Dumbbell className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No hay entrenamientos registrados todavía</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {sortedWorkouts.map((workout) => {
        const isOpen = openWorkouts.has(workout.id)
        return (
          <Collapsible key={workout.id} open={isOpen} onOpenChange={() => toggleWorkout(workout.id)}>
            <Card>
              <CollapsibleTrigger className="w-full">
                <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="text-left">
                      <CardTitle className="text-lg">
                        {new Date(workout.date).toLocaleDateString("es-ES", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Dumbbell className="h-4 w-4" />
                          <span>{workout.exercises.length} ejercicios</span>
                        </div>
                        {workout.duration && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{workout.duration} min</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge variant="secondary">{isOpen ? "Ocultar" : "Ver detalles"}</Badge>
                  </div>
                </CardHeader>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <CardContent className="pt-0 space-y-4">
                  {workout.exercises.map((exerciseLog) => (
                    <div key={exerciseLog.id} className="border-l-2 border-primary pl-4 py-2">
                      <h4 className="font-semibold mb-2">{getExerciseName(exerciseLog.exerciseId)}</h4>
                      <div className="space-y-1">
                        {exerciseLog.sets.map((set, index) => (
                          <div key={set.id} className="text-sm text-muted-foreground flex items-center gap-2">
                            <span className="font-medium">Serie {index + 1}:</span>
                            <span>
                              {set.reps} reps × {set.weight} kg
                            </span>
                            {set.completed && (
                              <Badge variant="outline" className="text-xs">
                                Completada
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                      {exerciseLog.notes && (
                        <p className="text-sm text-muted-foreground mt-2 italic">{exerciseLog.notes}</p>
                      )}
                    </div>
                  ))}
                  {workout.notes && (
                    <div className="pt-4 border-t">
                      <p className="text-sm">
                        <span className="font-semibold">Notas de la sesión:</span> {workout.notes}
                      </p>
                    </div>
                  )}
                </CardContent>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        )
      })}
    </div>
  )
}
