"use client"

import { MoreHorizontal, CheckCircle } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { CompleteJobModal } from "./CompleteJobModal"

export function JobActions({ id, status, clientName }: { id: number, status: string, clientName: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end">
        {/* Only show the Complete option if the job isn't already finished */}
        {status !== 'completed' ? (
          <div className="p-1">
            <CompleteJobModal jobId={id} clientName={clientName} />
          </div>
        ) : (
          <DropdownMenuItem disabled className="text-slate-400">
            <CheckCircle className="mr-2 h-4 w-4" />
            Job Finished
          </DropdownMenuItem>
        )}
        
        {/* DELETE BUTTON REMOVED FOR SECURITY & AUDIT TRAIL */}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}