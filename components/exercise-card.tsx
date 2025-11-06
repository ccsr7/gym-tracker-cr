"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Exercise } from "@/lib/types"

interface ExerciseCardProps {
  exercise: Exercise
  onClick?: () => void
}

const MUSCLE_GROUP_COLORS: Record<string, string> = {
  pecho: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  espalda: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  hombros: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  biceps: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  triceps: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  piernas: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  gluteos: "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
  abdominales: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
  cardio: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
}

export function ExerciseCard({ exercise, onClick }: ExerciseCardProps) {
  return (
    <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <div className="relative h-48 w-full bg-muted">
        {exercise.imageUrl ? (
          <Image src={exercise.imageUrl || "/placeholder.svg"} alt={exercise.name} fill className="object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">Sin imagen</div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-balance">{exercise.name}</h3>
        <div className="flex flex-wrap gap-2">
          {exercise.muscleGroups.map((group) => (
            <Badge key={group} variant="secondary" className={MUSCLE_GROUP_COLORS[group] || ""}>
              {group}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
