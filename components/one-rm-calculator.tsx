"use client"

import { useState } from "react"
import { Calculator, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { calculateOneRepMax, calculatePercentageWeight, RM_PERCENTAGES } from "@/lib/calculations"

export function OneRMCalculator() {
  const [weight, setWeight] = useState<number>(0)
  const [reps, setReps] = useState<number>(0)
  const [oneRM, setOneRM] = useState<number | null>(null)

  const handleCalculate = () => {
    if (weight > 0 && reps > 0) {
      const calculated = calculateOneRepMax(weight, reps)
      setOneRM(calculated)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Calculadora de RM
        </CardTitle>
        <CardDescription>Calcula tu máximo de una repetición y obtén recomendaciones de peso</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="weight">Peso levantado (kg)</Label>
            <Input
              id="weight"
              type="number"
              value={weight || ""}
              onChange={(e) => setWeight(Number.parseFloat(e.target.value) || 0)}
              placeholder="0"
              step="0.5"
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reps">Repeticiones</Label>
            <Input
              id="reps"
              type="number"
              value={reps || ""}
              onChange={(e) => setReps(Number.parseInt(e.target.value) || 0)}
              placeholder="0"
              min="1"
            />
          </div>
        </div>

        <Button onClick={handleCalculate} className="w-full" size="lg">
          <TrendingUp className="h-4 w-4 mr-2" />
          Calcular 1RM
        </Button>

        {oneRM !== null && (
          <div className="space-y-4">
            <div className="p-6 rounded-lg bg-primary text-primary-foreground text-center">
              <div className="text-sm font-medium mb-1">Tu 1RM estimado</div>
              <div className="text-4xl font-bold">{oneRM} kg</div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-sm">Recomendaciones de peso por porcentaje</h4>
              <div className="space-y-2">
                {RM_PERCENTAGES.map((item) => {
                  const recommendedWeight = calculatePercentageWeight(oneRM, item.percentage)
                  return (
                    <div
                      key={item.percentage}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-sm">
                          {item.percentage}%
                        </div>
                        <div>
                          <div className="font-medium">{recommendedWeight} kg</div>
                          <div className="text-xs text-muted-foreground">{item.reps} reps</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
