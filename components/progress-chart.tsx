"use client"

import { useMemo } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { WorkoutSession } from "@/lib/types"

interface ProgressChartProps {
  exerciseId: string
  exerciseName: string
  workouts: WorkoutSession[]
}

export function ProgressChart({ exerciseId, exerciseName, workouts }: ProgressChartProps) {
  const chartData = useMemo(() => {
    const exerciseLogs = workouts
      .filter((workout) => workout.exercises.some((ex) => ex.exerciseId === exerciseId))
      .map((workout) => {
        const exerciseLog = workout.exercises.find((ex) => ex.exerciseId === exerciseId)
        if (!exerciseLog) return null

        const maxWeight = Math.max(...exerciseLog.sets.map((set) => set.weight))
        const totalVolume = exerciseLog.sets.reduce((sum, set) => sum + set.reps * set.weight, 0)

        return {
          date: new Date(workout.date).toLocaleDateString("es-ES", { month: "short", day: "numeric" }),
          fullDate: workout.date,
          maxWeight,
          totalVolume,
        }
      })
      .filter((item) => item !== null)
      .sort((a, b) => new Date(a!.fullDate).getTime() - new Date(b!.fullDate).getTime())

    return exerciseLogs
  }, [exerciseId, workouts])

  const trend = useMemo(() => {
    if (chartData.length < 2) return "neutral"
    const first = chartData[0]!.maxWeight
    const last = chartData[chartData.length - 1]!.maxWeight
    if (last > first) return "up"
    if (last < first) return "down"
    return "neutral"
  }, [chartData])

  const improvement = useMemo(() => {
    if (chartData.length < 2) return 0
    const first = chartData[0]!.maxWeight
    const last = chartData[chartData.length - 1]!.maxWeight
    return ((last - first) / first) * 100
  }, [chartData])

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-balance">{exerciseName}</CardTitle>
          <CardDescription>No hay datos de progreso disponibles</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-balance">{exerciseName}</CardTitle>
            <CardDescription>{chartData.length} sesiones registradas</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {trend === "up" && <TrendingUp className="h-5 w-5 text-primary" />}
            {trend === "down" && <TrendingDown className="h-5 w-5 text-destructive" />}
            {trend === "neutral" && <Minus className="h-5 w-5 text-muted-foreground" />}
            <span
              className={`text-sm font-semibold ${trend === "up" ? "text-primary" : trend === "down" ? "text-destructive" : "text-muted-foreground"}`}
            >
              {improvement > 0 ? "+" : ""}
              {improvement.toFixed(1)}%
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Line
              type="monotone"
              dataKey="maxWeight"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--primary))", r: 4 }}
              name="Peso máximo (kg)"
            />
            <Line
              type="monotone"
              dataKey="totalVolume"
              stroke="hsl(var(--secondary))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--secondary))", r: 4 }}
              name="Volumen total (kg)"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
