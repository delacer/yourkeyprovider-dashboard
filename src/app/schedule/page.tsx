import { db } from "@/db";
import { jobs } from "@/db/schema";
import { asc, gte, and, ne } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, MapPin, User } from "lucide-react";
import { JobActions } from "@/components/JobActions";

export default async function SchedulePage() {
  // Fetch jobs scheduled for today onwards that aren't completed
  const upcomingJobs = await db.select()
    .from(jobs)
    .where(
      and(
        ne(jobs.status, 'completed'),
        gte(jobs.scheduledTime, new Date())
      )
    )
    .orderBy(asc(jobs.scheduledTime));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Schedule</h1>
        <p className="text-slate-500">Upcoming call-outs and appointments.</p>
      </div>

      <div className="grid gap-6">
        {upcomingJobs.length > 0 ? (
          upcomingJobs.map((job) => (
            <Card key={job.id} className="overflow-hidden border-l-4 border-l-blue-600 shadow-sm">
              <div className="flex flex-col md:flex-row">
                <div className="bg-slate-50 p-6 flex flex-col items-center justify-center border-r min-w-[150px]">
                  <CalendarIcon className="h-5 w-5 text-slate-400 mb-1" />
                  <span className="font-bold text-slate-900">
                    {job.scheduledTime?.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}
                  </span>
                  <span className="text-xs text-slate-500 uppercase tracking-tighter">
                    {job.scheduledTime?.toLocaleDateString('en-ZA', { weekday: 'long' })}
                  </span>
                </div>

                <CardContent className="flex-1 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{job.serviceType}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={job.status === 'urgent' ? 'destructive' : 'secondary'}>
                          {job.status}
                        </Badge>
                      </div>
                    </div>
                    <JobActions id={job.id} status={job.status ?? 'pending'} clientName={job.clientName} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      {job.scheduledTime?.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-blue-500" />
                      {job.clientName}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-500" />
                      {job.address}
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
            <CalendarIcon className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900">No upcoming jobs</h3>
            <p className="text-slate-500">Your schedule is currently clear.</p>
          </div>
        )}
      </div>
    </div>
  );
}