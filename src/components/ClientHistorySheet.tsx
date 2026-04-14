"use client"

import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { Clock } from "lucide-react";

// 1. Define what a Job looks like based on your schema
// src/components/ClientHistorySheet.tsx

interface Job {
  id: number;
  serviceType: string | null; // Database fields can be null
  address: string | null;
  status: string | null;
  createdAt: Date | string | number; // Be very flexible here
}

// 2. Define the Props for this component
interface ClientHistoryProps {
  phone: string;
  clientName: string;
  history: Job[]; // This means an array of Jobs
}

export function ClientHistorySheet({ phone, clientName, history = [] }: ClientHistoryProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="text-blue-600 hover:underline font-medium text-left">
          {clientName}
        </button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-slate-500" />
            History for {clientName}
          </SheetTitle>
          <p className="text-sm text-slate-500">{phone}</p>
        </SheetHeader>

        <div className="mt-8 space-y-6">
          {history.length === 0 ? (
            <p className="text-sm text-slate-400">No previous jobs found.</p>
          ) : (
            history.map((job) => (
              <div key={job.id} className="border-l-2 border-slate-200 pl-4 py-1 relative">
                <div className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-white 
                  ${job.status === 'completed' ? 'bg-green-500' : 'bg-amber-500'}`} 
                />
                
                <div className="flex justify-between items-start">
                  <p className="font-semibold text-sm">{job.serviceType}</p>
                  <span className="text-xs text-slate-400">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{job.address}</p>
                
                <div className="mt-2 flex gap-2">
                  <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-slate-100">
                    {job.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}