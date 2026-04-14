"use client"

import { useState } from "react"
import { createJob } from "../app/jobs/actions"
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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Plus, AlertCircle, Calendar } from "lucide-react"

export function AddJobModal() {
  const [open, setOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await createJob(formData);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#0f172a] hover:bg-slate-800">
          <Plus className="w-4 h-4 mr-2" /> New Job
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Register New Service</DialogTitle>
        </DialogHeader>
        
        <form action={handleSubmit} className="grid gap-5 py-4">
          {/* Client Details */}
          <div className="grid gap-2">
            <Label htmlFor="clientName">Client Name</Label>
            <Input name="clientName" id="clientName" placeholder="e.g. Sipho Mthembu" required />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="clientPhone">Client Phone (WhatsApp)</Label>
            <Input 
              name="clientPhone" 
              id="clientPhone" 
              placeholder="+27 82 123 4567" 
              type="tel"
              required 
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="serviceType">Service Required</Label>
            <Input name="serviceType" id="serviceType" placeholder="e.g. Vehicle Lockout" required />
          </div>

          {/* Urgency & Timing Section */}
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label className="flex items-center gap-1">
                Priority
              </Label>
              <Select name="status" defaultValue="pending">
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Standard</SelectItem>
                  <SelectItem value="urgent">🚨 Urgent Call</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="scheduledTime" className="flex items-center gap-1">
                Schedule
              </Label>
              <Input 
                name="scheduledTime" 
                id="scheduledTime" 
                type="datetime-local" 
                className="text-xs"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="address">Site Address</Label>
            <Input name="address" id="address" placeholder="Unit, Street, Suburb" required />
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 mt-2">
            Confirm & Save Job
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}