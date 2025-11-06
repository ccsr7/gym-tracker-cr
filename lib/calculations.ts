// Utility functions for 1RM calculations and percentages

// Calculate 1RM using Epley formula: 1RM = weight × (1 + reps/30)
export function calculateOneRepMax(weight: number, reps: number): number {
  if (reps === 1) return weight
  return Math.round(weight * (1 + reps / 30))
}

// Calculate weight for a target percentage of 1RM
export function calculatePercentageWeight(oneRepMax: number, percentage: number): number {
  return Math.round((oneRepMax * percentage) / 100)
}

// Get recommended rep ranges for different percentages
export const RM_PERCENTAGES = [
  { percentage: 100, reps: "1", label: "100% (1RM)" },
  { percentage: 95, reps: "2", label: "95% (2 reps)" },
  { percentage: 90, reps: "3-4", label: "90% (3-4 reps)" },
  { percentage: 85, reps: "5-6", label: "85% (5-6 reps)" },
  { percentage: 80, reps: "6-8", label: "80% (6-8 reps)" },
  { percentage: 75, reps: "8-10", label: "75% (8-10 reps)" },
  { percentage: 70, reps: "10-12", label: "70% (10-12 reps)" },
  { percentage: 65, reps: "12-15", label: "65% (12-15 reps)" },
  { percentage: 60, reps: "15+", label: "60% (15+ reps)" },
]

// Calculate total volume for a workout (sets × reps × weight)
export function calculateVolume(sets: { reps: number; weight: number }[]): number {
  return sets.reduce((total, set) => total + set.reps * set.weight, 0)
}
