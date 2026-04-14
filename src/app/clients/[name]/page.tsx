import { db } from "@/db";
import { jobs } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Wrench, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function ClientHistoryPage({ params }: { params: { name: string } }) {
  // Decode the name from the URL (e.g., John%20Doe -> John Doe)
  const decodedName = decodeURIComponent(params.name);

  const clientJobs = await db.select()
    .from(jobs)
    .where(eq(jobs.clientName, decodedName))
    .orderBy(desc(jobs.scheduledTime));

  return (
    <div className="p-6 space-y-6">
      <Link href="/clients" className="text-blue-600 flex items-center gap-2 text-sm hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Clients
      </Link>

      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{decodedName}</h1>
        <p className="text-slate-500">Service history and recorded call-outs.</p>
      </div>

      <div className="space-y-4">
        {clientJobs.map((job) => (
          <Card key={job.id} className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-blue-600" />
                    <span className="font-bold text-lg">{job.serviceType}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <Calendar className="h-3.5 w-3.5" />
                    {job.scheduledTime?.toLocaleDateString('en-ZA')}
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.address}
                  </div>
                </div>
                <Badge variant={job.status === 'completed' ? 'outline' : 'default'}>
                  {job.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}