"use client"

import { useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { sendMessageAction } from "./actions";

export function ChatForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <div className="p-4 bg-white border-t">
      <form 
        ref={formRef}
        action={async (formData) => {
          await sendMessageAction(formData);
          formRef.current?.reset();
        }} 
        className="flex gap-2"
      >
        <Input 
          name="content"
          placeholder="Type your message..." 
          className="flex-1 bg-slate-50 border-slate-200 focus-visible:ring-blue-600"
          required
        />
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700 shadow-md">
          <Send className="h-4 w-4 mr-2" />
          Send
        </Button>
      </form>
    </div>
  );
}