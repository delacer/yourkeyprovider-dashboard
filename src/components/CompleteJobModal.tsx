"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { logPayment } from "@/app/revenue/action"
import { CheckCircle } from "lucide-react"

export function CompleteJobModal({ jobId, clientName }: { jobId: number, clientName: string }) {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Still using parseFloat to send a number to your server action
    await logPayment(jobId, parseFloat(amount))
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="text-green-600 hover:text-green-700 hover:bg-green-50 flex gap-2">
          <CheckCircle className="h-4 w-4" />
          Complete Job
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete Job for {clientName}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            {/* Updated Label to Rands */}
            <Label htmlFor="amount">Final Amount Charged (R)</Label>
            <div className="relative">
              {/* Swapped Dollar icon for a Rand 'R' prefix */}
              <span className="absolute left-3 top-2.5 h-4 w-4 text-sm font-bold text-slate-400">
                R
              </span>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                className="pl-9"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>
          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
            Log Payment & Complete
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}