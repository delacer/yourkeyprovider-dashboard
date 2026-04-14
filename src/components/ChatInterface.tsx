"use client";

import { useState } from "react";
import { User, Send, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ChatInterface({ initialConversations, allMessages }: any) {
  const [selectedJobId, setSelectedJobId] = useState(initialConversations[0]?.jobId);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter threads based on search
  const filteredConversations = initialConversations.filter((c: any) =>
    c.clientName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get messages for the currently active chat
  const activeMessages = allMessages.filter((m: any) => m.jobId === selectedJobId);
  const activeClient = initialConversations.find((c: any) => c.jobId === selectedJobId);

  return (
    <div className="flex h-full bg-white border rounded-xl shadow-sm overflow-hidden">
      {/* --- SIDEBAR --- */}
      <div className="w-80 border-r flex flex-col bg-slate-50/30">
        <div className="p-4 border-b space-y-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search clients..."
              className="pl-9 bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((chat: any) => (
            <button
              key={chat.jobId}
              onClick={() => setSelectedJobId(chat.jobId)}
              className={cn(
                "w-full p-4 flex flex-col items-start border-b transition-colors text-left",
                selectedJobId === chat.jobId ? "bg-blue-50 border-r-4 border-r-blue-600" : "hover:bg-slate-50"
              )}
            >
              <div className="flex justify-between w-full items-center mb-1">
                <span className="font-bold text-slate-900 truncate">{chat.clientName}</span>
                <span className="text-[10px] text-slate-400">
                  {chat.lastSent?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate w-full">{chat.lastMessage}</p>
            </button>
          ))}
        </div>
      </div>

      {/* --- CHAT VIEW --- */}
      <div className="flex-1 flex flex-col">
        {activeClient ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <User className="text-blue-600 h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{activeClient.clientName}</h3>
                  <p className="text-[10px] text-blue-600 font-bold uppercase tracking-tight">
                    {activeClient.service}
                  </p>
                </div>
              </div>
            </div>

            {/* Message History Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#f8f9fa]">
              {activeMessages.map((msg: any) => (
                <div key={msg.id} className="flex flex-col items-start">
                  <div className="max-w-[80%] bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm">
                    <p className="text-sm text-slate-800 leading-relaxed">{msg.content}</p>
                    <span className="text-[9px] text-slate-400 block mt-1 text-right italic">
                      {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t bg-white">
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <Input placeholder="Type a message..." className="rounded-full bg-slate-50 border-none px-4" />
                <Button size="icon" className="rounded-full shrink-0 bg-blue-600">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-2">
            <Search className="h-10 w-10 opacity-20" />
            <p>Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}