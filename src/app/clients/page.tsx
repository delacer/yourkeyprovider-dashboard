import { db } from "@/db";
import { jobs } from "@/db/schema";
import { sql, desc } from "drizzle-orm";
import ClientsClientPage from "./ClientsClientPage";

export default async function ClientsPage() {
  // Fixes the grouping error by using explicit column references
  const data = await db.select({
    name: jobs.clientName,
    address: jobs.address,
    // We cast count to a number because Postgres returns it as a string
    totalJobs: sql<number>`cast(count(${jobs.id}) as int)`,
  })
  .from(jobs)
  .groupBy(jobs.clientName, jobs.address)
  .orderBy(desc(sql`max(${jobs.scheduledTime})`));

  return <ClientsClientPage initialClients={data} />;
}