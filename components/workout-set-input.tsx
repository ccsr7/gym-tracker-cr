"use client"
import { Check, X, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { WorkoutSet } from "@/lib/types"

interface WorkoutSetInputProps {
  set: WorkoutSet
  setNumber: number
  onUpdate: (updates: Partial<WorkoutSet>) => void
  onToggleComplete: () => void
  onDelete: () => void
}

export function WorkoutSetInput({ set, setNumber, onUpdate, onToggleComplete, onDelete }: WorkoutSetInputProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg border transition-colors",
        set.completed ? "bg-primary/10 border-primary" : "bg-card border-border",
      )}
    >
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-sm font-semibold">
        {setNumber}
      </div>

      <div className="flex-1 grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Reps</label>
          <Input
            type="number"
            value={set.reps || ""}
            onChange={(e) => onUpdate({ reps: Number.parseInt(e.target.value) || 0 })}
            className="h-10"
            min="0"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Peso (kg)</label>
          <Input
            type="number"
            value={set.weight || ""}
            onChange={(e) => onUpdate({ weight: Number.parseFloat(e.target.value) || 0 })}
            className="h-10"
            step="0.5"
            min="0"
          />
        </div>
      </div>

      <div className="flex gap-1 shrink-0">
        <Button
          size="icon"
          variant={set.completed ? "default" : "outline"}
          onClick={onToggleComplete}
          className={cn("h-10 w-10", set.completed && "bg-primary hover:bg-primary/90")}
        >
          {set.completed ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={onDelete}
          className="h-10 w-10 text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
