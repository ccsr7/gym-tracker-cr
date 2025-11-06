import { OneRMCalculator } from "@/components/one-rm-calculator"

export default function CalculatorPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-balance">Calculadora de RM</h1>
        <p className="text-muted-foreground text-lg">
          Calcula tu máximo de una repetición y planifica tu entrenamiento
        </p>
      </div>
      <OneRMCalculator />
    </div>
  )
}
