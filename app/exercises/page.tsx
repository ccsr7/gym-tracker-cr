import { ExerciseLibrary } from "@/components/exercise-library"

export default function ExercisesPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-balance">Biblioteca de Ejercicios</h1>
        <p className="text-muted-foreground text-lg">Explora y busca ejercicios por grupo muscular</p>
      </div>
      <ExerciseLibrary />
    </div>
  )
}
