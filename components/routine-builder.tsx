"use client"

import { useState, useEffect } from "react"
import { Plus, Trash2, GripVertical, Link2 } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import type { Exercise, RoutineDay } from "@/lib/types"

interface RoutineBuilderProps {
  exercises: Exercise[]
  onSave: (days: RoutineDay[]) => void
  initialDays?: RoutineDay[]
}

export function RoutineBuilder({ exercises, onSave, initialDays }: RoutineBuilderProps) {
  const [days, setDays] = useState<RoutineDay[]>(
    initialDays || [
      {
        id: `day-${Date.now()}`,
        name: "Día 1",
        exercises: [],
      },
    ],
  )

  useEffect(() => {
    if (initialDays && initialDays.length > 0) {
      setDays(initialDays)
    }
  }, [initialDays])

  const addDay = () => {
    const newDay: RoutineDay = {
      id: `day-${Date.now()}`,
      name: `Día ${days.length + 1}`,
      exercises: [],
    }
    setDays([...days, newDay])
  }

  const removeDay = (dayId: string) => {
    setDays(days.filter((d) => d.id !== dayId))
  }

  const updateDayName = (dayId: string, name: string) => {
    setDays(days.map((d) => (d.id === dayId ? { ...d, name } : d)))
  }

  const addExerciseToDay = (dayId: string, exerciseId: string) => {
    setDays(
      days.map((d) => {
        if (d.id === dayId) {
          return {
            ...d,
            exercises: [
              ...d.exercises,
              {
                exerciseId,
                targetSets: 3,
                targetReps: 10,
                isBiserie: false,
                order: d.exercises.length,
              },
            ],
          }
        }
        return d
      }),
    )
  }

  const removeExerciseFromDay = (dayId: string, index: number) => {
    setDays(
      days.map((d) => {
        if (d.id === dayId) {
          return {
            ...d,
            exercises: d.exercises.filter((_, i) => i !== index),
          }
        }
        return d
      }),
    )
  }

  const updateExerciseInDay = (
    dayId: string,
    index: number,
    updates: { targetSets?: number; targetReps?: number; isBiserie?: boolean },
  ) => {
    setDays(
      days.map((d) => {
        if (d.id === dayId) {
          return {
            ...d,
            exercises: d.exercises.map((ex, i) => (i === index ? { ...ex, ...updates } : ex)),
          }
        }
        return d
      }),
    )
  }

  const getExerciseName = (exerciseId: string) => {
    return exercises.find((e) => e.id === exerciseId)?.name || "Ejercicio desconocido"
  }

  return (
    <div className="space-y-6">
      {days.map((day) => (
        <Card key={day.id}>
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <Input
                  value={day.name}
                  onChange={(e) => updateDayName(day.id, e.target.value)}
                  className="text-lg font-semibold"
                  placeholder="Nombre del día"
                />
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeDay(day.id)} disabled={days.length === 1}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {day.exercises.map((exercise, index) => (
              <div key={index} className="flex items-start gap-3 p-4 border rounded-lg bg-card">
                <GripVertical className="h-5 w-5 text-muted-foreground mt-1 shrink-0" />

                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{getExerciseName(exercise.exerciseId)}</div>
                    <Button variant="ghost" size="icon" onClick={() => removeExerciseFromDay(day.id, index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Series objetivo</Label>
                      <Input
                        type="number"
                        value={exercise.targetSets}
                        onChange={(e) =>
                          updateExerciseInDay(day.id, index, { targetSets: Number.parseInt(e.target.value) || 0 })
                        }
                        min="1"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Reps objetivo</Label>
                      <Input
                        type="number"
                        value={exercise.targetReps}
                        onChange={(e) =>
                          updateExerciseInDay(day.id, index, { targetReps: Number.parseInt(e.target.value) || 0 })
                        }
                        min="1"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id={`biserie-${day.id}-${index}`}
                      checked={exercise.isBiserie}
                      onCheckedChange={(checked) =>
                        updateExerciseInDay(day.id, index, { isBiserie: checked as boolean })
                      }
                    />
                    <Label htmlFor={`biserie-${day.id}-${index}`} className="text-sm flex items-center gap-1">
                      <Link2 className="h-3 w-3" />
                      Biserie (superset)
                    </Label>
                  </div>
                </div>
              </div>
            ))}

            <Select onValueChange={(value) => addExerciseToDay(day.id, value)}>
              <SelectTrigger>
                <Plus className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Añadir ejercicio" />
              </SelectTrigger>
              <SelectContent>
                {exercises.map((exercise) => (
                  <SelectItem key={exercise.id} value={exercise.id}>
                    {exercise.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      ))}

      <div className="flex gap-3">
        <Button onClick={addDay} variant="outline" className="flex-1 bg-transparent">
          <Plus className="h-4 w-4 mr-2" />
          Añadir Día
        </Button>
        <Button onClick={() => onSave(days)} className="flex-1" size="lg">
          Guardar Rutina
        </Button>
      </div>
    </div>
  )
}
