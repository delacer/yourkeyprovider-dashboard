"use server"

import { db } from "@/db";
import { revenue, jobs } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function logPayment(jobId: number, amount: number) {
  // 1. Record the money
  // We use the property names exactly as they appear in your schema.ts
  await db.insert(revenue).values({
    jobId: jobId, 
    amount: amount.toString(), // Drizzle 'decimal' needs a string to preserve precision
    paymentStatus: 'paid',     // Check your schema: is it 'paymentStatus' or 'payment_status'?
  });

  // 2. Mark the job as completed
  await db.update(jobs)
    .set({ status: 'completed' })
    .where(eq(jobs.id, jobId));

  revalidatePath("/");
  revalidatePath("/jobs");
}