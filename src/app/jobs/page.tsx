import { getJobs } from "./actions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AddJobModal } from "@/components/AddJobModal";
import { JobActions } from "@/components/JobActions";
import { ClientHistorySheet } from "@/components/ClientHistorySheet"; // Import our new component
import { CalendarClock, AlertTriangle } from "lucide-react";

export default async function JobsPage() {
  const allJobs = await getJobs();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Job Board</h1>
          <p className="text-slate-500">Manage appointments and emergency service calls.</p>
        </div>
        <AddJobModal />
      </div>

      <div className="border rounded-xl bg-white shadow-sm overflow-hidden border-slate-200">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Service & Priority</TableHead>
              <TableHead>Scheduled Time</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allJobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-20 text-slate-500">
                  <div className="flex flex-col items-center gap-2">
                    <p className="font-medium text-lg text-slate-900">No active jobs</p>
                    <p>New appointments and urgent calls will appear here.</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              allJobs.map((job) => (
                <TableRow 
                  key={job.id} 
                  className={`transition-colors ${
                    job.status === 'completed' ? 'opacity-70 grayscale-[0.3]' : 'hover:bg-slate-50/50'
                  }`}
                >
                  <TableCell className="font-mono text-xs text-slate-400">
                    #{job.id}
                  </TableCell>
                  <TableCell>
                    {/* Integrated the Client History Sheet here */}
                    <ClientHistorySheet 
  clientName={job.clientName}
  phone={job.clientPhone}
  // We use 'as any[]' if the types are being stubborn, 
  // or just ensure the filter returns the correct shape
  history={allJobs.filter(j => j.clientPhone === job.clientPhone) as any}
/>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{job.serviceType}</span>
                      {job.status === 'urgent' && (
                        <Badge className="bg-red-600 hover:bg-red-700 text-white border-none px-1.5 py-0">
                          <AlertTriangle className="h-3 w-3 mr-1" /> URGENT
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CalendarClock className="h-4 w-4 text-slate-400" />
                      {job.scheduledTime 
                        ? new Date(job.scheduledTime).toLocaleString('en-ZA', { 
                            day: '2-digit', 
                            month: 'short', 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })
                        : <span className="text-slate-400 italic">ASAP</span>
                      }
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-500 max-w-[180px] truncate">
                    {job.address}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={`capitalize ${
                        job.status === 'urgent' 
                          ? "bg-red-50 text-red-700 border-red-200" 
                          : job.status === 'completed'
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-blue-50 text-blue-700 border-blue-200"
                      }`}
                    >
                      {job.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <JobActions 
                      id={job.id} 
                      status={job.status ?? 'pending'} 
                      clientName={job.clientName}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}