import { db } from "@/db";
import { messages } from "@/db/schema";
import { asc } from "drizzle-orm";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, MessageSquare } from "lucide-react";
import { ChatForm } from "./ChatForm";

export default async function ChatPage() {
  // Fetch existing messages
  const allMessages = await db.select().from(messages).orderBy(asc(messages.sentAt));

  return (
    <div className="flex h-[calc(100vh-2rem)] flex-col p-6 gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Communication</h1>
        <p className="text-slate-500">Secure dispatch and client messaging.</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden bg-white shadow-sm border-slate-200">
        {/* Chat Header */}
        <div className="p-4 border-b bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm">Locksmith Dispatch</p>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                Online & Encrypted
              </p>
            </div>
          </div>
        </div>

        {/* Message Area */}
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
          {allMessages.length > 0 ? (
            allMessages.map((msg) => {
              // Explicitly check senderId - change 'admin' to match your DB string if different
              const isMe = msg.senderRole === 'admin';
              
              return (
                <div 
                  key={msg.id} 
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                    isMe 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-900 border border-slate-200 rounded-tl-none'
                  }`}>
                    <p>{msg.content}</p>
                    <p className={`text-[10px] mt-1 opacity-70 ${
                      isMe ? 'text-blue-100' : 'text-slate-500'
                    }`}>
                      {msg.sentAt?.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <MessageSquare className="h-12 w-12 opacity-20 mb-2" />
              <p className="text-sm italic">No messages yet. Start a conversation with your team.</p>
            </div>
          )}
        </CardContent>

        {/* Input Area (Dynamic Client Component) */}
        <ChatForm />
      </Card>
    </div>
  );
}