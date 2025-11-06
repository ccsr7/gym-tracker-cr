"use client"

import { useState, useEffect } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RoutineBuilder } from "@/components/routine-builder"
import { RoutineCard } from "@/components/routine-card"
import { getRoutines, addRoutine, updateRoutine, getExercises, deleteRoutine } from "@/lib/storage"
import type { Routine, RoutineDay, Exercise } from "@/lib/types"

export default function RoutinesPage() {
  const [routines, setRoutines] = useState<Routine[]>([])
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [showBuilder, setShowBuilder] = useState(false)
  const [routineName, setRoutineName] = useState("")
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null)

  useEffect(() => {
    setRoutines(getRoutines())
    setExercises(getExercises())
  }, [])

  const handleSaveRoutine = (days: RoutineDay[]) => {
    if (!routineName.trim()) {
      alert("Por favor, ingresa un nombre para la rutina")
      return
    }

    if (editingRoutine) {
      // Update existing routine
      updateRoutine(editingRoutine.id, { name: routineName, days })
      setRoutines(getRoutines())
    } else {
      // Create new routine
      const newRoutine: Routine = {
        id: `routine-${Date.now()}`,
        name: routineName,
        days,
        createdAt: new Date().toISOString(),
        isActive: routines.length === 0, // First routine is active by default
      }
      addRoutine(newRoutine)
      setRoutines(getRoutines())
    }

    setShowBuilder(false)
    setRoutineName("")
    setEditingRoutine(null)
  }

  const handleActivateRoutine = (routineId: string) => {
    // Deactivate all routines
    routines.forEach((r) => {
      updateRoutine(r.id, { isActive: false })
    })
    // Activate selected routine
    updateRoutine(routineId, { isActive: true })
    setRoutines(getRoutines())
  }

  const handleEditRoutine = (routine: Routine) => {
    setEditingRoutine(routine)
    setRoutineName(routine.name)
    setShowBuilder(true)
  }

  const handleDeleteRoutine = (routineId: string) => {
    deleteRoutine(routineId)
    setRoutines(getRoutines())
  }

  const handleNewRoutine = () => {
    setEditingRoutine(null)
    setRoutineName("")
    setShowBuilder(true)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-balance">Mis Rutinas</h1>
          <p className="text-muted-foreground text-lg">Crea y gestiona tus rutinas de entrenamiento</p>
        </div>
        <Button onClick={handleNewRoutine} size="lg">
          <Plus className="h-4 w-4 mr-2" />
          Nueva Rutina
        </Button>
      </div>

      {routines.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p className="mb-4">No tienes rutinas creadas todavía</p>
          <Button onClick={handleNewRoutine}>
            <Plus className="h-4 w-4 mr-2" />
            Crear Primera Rutina
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {routines.map((routine) => (
            <RoutineCard
              key={routine.id}
              routine={routine}
              exercises={exercises}
              onActivate={() => handleActivateRoutine(routine.id)}
              onEdit={() => handleEditRoutine(routine)}
              onDelete={() => handleDeleteRoutine(routine.id)}
              isActive={routine.isActive}
            />
          ))}
        </div>
      )}

      <Dialog open={showBuilder} onOpenChange={setShowBuilder}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingRoutine ? "Editar Rutina" : "Nueva Rutina"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="routine-name">Nombre de la rutina</Label>
              <Input
                id="routine-name"
                value={routineName}
                onChange={(e) => setRoutineName(e.target.value)}
                placeholder="Ej: Push Pull Legs, Torso Pierna..."
              />
            </div>

            <RoutineBuilder
              exercises={exercises}
              onSave={handleSaveRoutine}
              initialDays={editingRoutine?.days}
              key={editingRoutine?.id || "new"}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
