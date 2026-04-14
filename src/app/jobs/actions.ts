"use server"

import { db } from "@/db";
import { jobs, messages, revenue } from "@/db/schema"; 
import { desc, eq, sql } from "drizzle-orm"; // Added sql for custom sorting
import { revalidatePath } from "next/cache";

/**
 * MOCK COMMUNICATION HUB
 */
async function recordAndSendMessage(jobId: number, phone: string, content: string) {
  await db.insert(messages).values({
    jobId: jobId,
    senderRole: 'admin',
    content: content,
  });

  await new Promise((resolve) => setTimeout(resolve, 800));
  console.log(`\n--- 📱 MSG LOGGED & SENT (#${jobId}) ---`);
  console.log(`TO: ${phone} | CONTENT: ${content}`);
  console.log("---------------------------------------\n");
  
  return { success: true };
}

/**
 * FETCH JOBS WITH PRIORITY SORTING
 * Urgent -> 1st
 * Pending -> 2nd
 * Completed -> 3rd
 * Cancelled -> 4th
 */
export async function getJobs() {
  return await db.select()
    .from(jobs)
    .orderBy(
      // Custom SQL logic to assign numbers to statuses for sorting
      sql`CASE 
        WHEN ${jobs.status} = 'urgent' THEN 1 
        WHEN ${jobs.status} = 'pending' THEN 2 
        WHEN ${jobs.status} = 'completed' THEN 3 
        WHEN ${jobs.status} = 'cancelled' THEN 4
        ELSE 5 
      END`,
      desc(jobs.createdAt) // Within each status group, newest jobs stay on top
    );
}

export async function createJob(formData: FormData) {
  const clientName = formData.get("clientName") as string;
  const clientPhone = formData.get("clientPhone") as string;
  const serviceType = formData.get("serviceType") as string;
  const address = formData.get("address") as string;
  const status = formData.get("status") as 'pending' | 'urgent';
  const scheduledTimeRaw = formData.get("scheduledTime") as string;

  const scheduledTime = scheduledTimeRaw ? new Date(scheduledTimeRaw) : null;

  const [newJob] = await db.insert(jobs).values({
    clientName,
    clientPhone,
    serviceType,
    address,
    status: status || 'pending',
    scheduledTime,
  }).returning();

  if (newJob) {
    let notificationText = "";
    if (status === 'urgent') {
      notificationText = `🚨 URGENT: Hello ${clientName}, YourKeyProvider has received your emergency request for ${serviceType} at ${address}. A technician is being dispatched immediately!`;
    } else if (scheduledTime) {
      const timeString = scheduledTime.toLocaleString('en-ZA', { weekday: 'long', hour: '2-digit', minute: '2-digit' });
      notificationText = `✅ CONFIRMED: Hello ${clientName}, your appointment for ${serviceType} is scheduled for ${timeString} at ${address}.`;
    } else {
      notificationText = `Hello ${clientName}, we've received your request for ${serviceType}. We'll call you shortly to confirm.`;
    }

    await recordAndSendMessage(newJob.id, clientPhone, notificationText);
  }

  revalidatePath("/jobs");
  revalidatePath("/communication");
}

export async function updateJobStatus(id: number, status: 'pending' | 'urgent' | 'completed' | 'cancelled') {
  const result = await db.update(jobs)
    .set({ status })
    .where(eq(jobs.id, id))
    .returning();

  const updatedJob = result[0];
  
  if (updatedJob && status === 'completed') {
    const completionMessage = `🏁 Job Completed: Hello ${updatedJob.clientName}, your service is done! Thank you for choosing YourKeyProvider!`;
    await recordAndSendMessage(updatedJob.id, updatedJob.clientPhone, completionMessage);
  }

  if (updatedJob && status === 'cancelled') {
    console.log(`Job #${id} was marked as CANCELLED for audit purposes.`);
  }

  revalidatePath("/jobs");
  revalidatePath("/communication");
  revalidatePath("/reports"); 
}
export async function getClientHistory(phone: string) {
  // 1. Get all jobs associated with this phone number
  const clientJobs = await db.select()
    .from(jobs)
    .where(eq(jobs.clientPhone, phone))
    .orderBy(desc(jobs.createdAt));

  // 2. Get all messages for those specific jobs
  // (We'll handle this in the UI to keep it clean)
  return clientJobs;
}