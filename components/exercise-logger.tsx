"use client"
import { useState } from "react"
import Image from "next/image"
import { Plus, Trash2, Calculator } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { WorkoutSetInput } from "@/components/workout-set-input"
import { OneRMDialog } from "@/components/one-rm-dialog"
import type { Exercise, ExerciseLog, WorkoutSet } from "@/lib/types"

interface ExerciseLoggerProps {
  exercise: Exercise
  log: ExerciseLog
  onUpdate: (updates: Partial<ExerciseLog>) => void
  onRemove: () => void
  isBiserie?: boolean
}

export function ExerciseLogger({ exercise, log, onUpdate, onRemove, isBiserie = false }: ExerciseLoggerProps) {
  const [showCalculator, setShowCalculator] = useState(false)

  const addSet = () => {
    const newSet: WorkoutSet = {
      id: `set-${Date.now()}`,
      reps: 0,
      weight: 0,
      completed: false,
    }
    onUpdate({ sets: [...log.sets, newSet] })
  }

  const updateSet = (setId: string, updates: Partial<WorkoutSet>) => {
    const updatedSets = log.sets.map((set) => (set.id === setId ? { ...set, ...updates } : set))
    onUpdate({ sets: updatedSets })
  }

  const toggleSetComplete = (setId: string) => {
    const updatedSets = log.sets.map((set) => (set.id === setId ? { ...set, completed: !set.completed } : set))
    onUpdate({ sets: updatedSets })
  }

  const removeSet = (setId: string) => {
    const updatedSets = log.sets.filter((set) => set.id !== setId)
    onUpdate({ sets: updatedSets })
  }

  return (
    <>
      <Card className={isBiserie ? "border-l-4 border-l-secondary" : ""}>
        <CardHeader className="pb-4">
          <div className="flex items-start gap-4">
            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted shrink-0">
              {exercise.imageUrl ? (
                <Image
                  src={exercise.imageUrl || "/placeholder.svg"}
                  alt={exercise.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-xs text-muted-foreground">Sin imagen</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-xl text-balance">{exercise.name}</CardTitle>
                <Button variant="ghost" size="icon" onClick={onRemove} className="shrink-0">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {exercise.muscleGroups.map((group) => (
                  <Badge key={group} variant="secondary" className="text-xs">
                    {group}
                  </Badge>
                ))}
                {isBiserie && (
                  <Badge variant="outline" className="text-xs border-secondary text-secondary-foreground">
                    Biserie
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {log.sets.map((set, index) => (
            <WorkoutSetInput
              key={set.id}
              set={set}
              setNumber={index + 1}
              onUpdate={(updates) => updateSet(set.id, updates)}
              onToggleComplete={() => toggleSetComplete(set.id)}
              onDelete={() => removeSet(set.id)}
            />
          ))}

          <div className="flex gap-2 pt-2">
            <Button onClick={addSet} className="flex-1 bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Añadir Serie
            </Button>
            <Button onClick={() => setShowCalculator(true)} variant="outline" size="icon">
              <Calculator className="h-4 w-4" />
            </Button>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Notas</label>
            <Textarea
              placeholder="RPE, sensaciones, comentarios..."
              value={log.notes || ""}
              onChange={(e) => onUpdate({ notes: e.target.value })}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <OneRMDialog open={showCalculator} onOpenChange={setShowCalculator} exerciseName={exercise.name} />
    </>
  )
}
