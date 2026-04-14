"use server"

import { db } from "@/db";
import { messages } from "@/db/schema";
import { revalidatePath } from "next/cache";

export async function sendMessageAction(formData: FormData) {
  const content = formData.get("content") as string;
  
  if (!content || content.trim() === "") return;

  try {
    await db.insert(messages).values({
      content: content,
      // Fixed: Schema uses 'senderRole', not 'senderId'
      senderRole: "admin", 
      sentAt: new Date(),
      // Note: If you want to link this to a specific job, 
      // you would add: jobId: 123
    });

    revalidatePath("/chat");
  } catch (error) {
    console.error("Drizzle Insert Error:", error);
  }
}