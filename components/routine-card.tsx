"use client"

import { Calendar, Dumbbell, Check, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Routine, Exercise } from "@/lib/types"

interface RoutineCardProps {
  routine: Routine
  exercises: Exercise[]
  onActivate: () => void
  onEdit: () => void
  onDelete: () => void
  isActive: boolean
}

export function RoutineCard({ routine, exercises, onActivate, onEdit, onDelete, isActive }: RoutineCardProps) {
  const getExerciseName = (exerciseId: string) => {
    return exercises.find((e) => e.id === exerciseId)?.name || "Ejercicio desconocido"
  }

  const totalExercises = routine.days.reduce((sum, day) => sum + day.exercises.length, 0)

  const handleDelete = () => {
    if (confirm(`¿Estás seguro de que deseas eliminar la rutina "${routine.name}"?`)) {
      onDelete()
    }
  }

  return (
    <Card className={isActive ? "border-primary border-2" : ""}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-balance">{routine.name}</CardTitle>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{routine.days.length} días</span>
              </div>
              <div className="flex items-center gap-1">
                <Dumbbell className="h-4 w-4" />
                <span>{totalExercises} ejercicios</span>
              </div>
            </div>
          </div>
          {isActive && (
            <Badge className="bg-primary">
              <Check className="h-3 w-3 mr-1" />
              Activa
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          {routine.days.map((day) => (
            <div key={day.id} className="text-sm">
              <div className="font-medium">{day.name}</div>
              <div className="text-muted-foreground text-xs">
                {day.exercises.map((ex) => getExerciseName(ex.exerciseId)).join(", ")}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          {!isActive && (
            <Button onClick={onActivate} variant="default" className="flex-1">
              Activar Rutina
            </Button>
          )}
          <Button onClick={onEdit} variant="outline" className="flex-1 bg-transparent">
            Editar
          </Button>
          <Button onClick={handleDelete} variant="destructive" size="icon">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
