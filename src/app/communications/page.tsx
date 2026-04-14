import { db } from "@/db";
import { messages, jobs } from "@/db/schema";
import { desc, eq, asc } from "drizzle-orm";
import { ChatInterface } from "@/components/ChatInterface";

export default async function CommunicationPage() {
  // 1. Fetch all messages with job/client info
  const allMessages = await db.select({
    id: messages.id,
    content: messages.content,
    sentAt: messages.sentAt,
    jobId: messages.jobId,
    clientName: jobs.clientName,
    service: jobs.serviceType,
  })
  .from(messages)
  .leftJoin(jobs, eq(messages.jobId, jobs.id))
  .orderBy(asc(messages.sentAt)); // Order by time for the chat bubbles

  // 2. Group messages by Job (Conversation) for the sidebar
  const conversationsMap = new Map();
  allMessages.forEach((msg) => {
    conversationsMap.set(msg.jobId, {
      jobId: msg.jobId,
      clientName: msg.clientName,
      service: msg.service,
      lastMessage: msg.content,
      lastSent: msg.sentAt,
    });
  });

  const uniqueConversations = Array.from(conversationsMap.values());

  return (
    <div className="p-6 h-[calc(100vh-40px)]">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Messages</h1>
      <ChatInterface 
        initialConversations={uniqueConversations} 
        allMessages={allMessages} 
      />
    </div>
  );
}