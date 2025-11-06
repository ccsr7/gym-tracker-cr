"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { OneRMCalculator } from "@/components/one-rm-calculator"

interface OneRMDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  exerciseName?: string
}

export function OneRMDialog({ open, onOpenChange, exerciseName }: OneRMDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{exerciseName ? `Calculadora RM - ${exerciseName}` : "Calculadora RM"}</DialogTitle>
        </DialogHeader>
        <OneRMCalculator />
      </DialogContent>
    </Dialog>
  )
}
