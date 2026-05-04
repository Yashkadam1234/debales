"use client";

import { useState } from "react";
import { useChat } from "@/hooks/useChat";
import MessageBubble from "./MessageBubble";

type Props = {
  slug: string;
  conversationId: string | null;
};

export default function ChatWindow({
  slug,
  conversationId,
}: Props) {
  const [input, setInput] = useState("");
  const { messages, sendMessage, isLoading } = useChat(
    slug,
    conversationId
  );

  const handleSend = async () => {
    if (!input) return;
    await sendMessage(input);
    setInput("");
  };

  return (
    <div className="flex-1 flex flex-col p-4">
      <div className="flex-1 overflow-y-auto space-y-3">
        {messages.map((msg: any, i: number) => (
          <MessageBubble key={i} message={msg} />
        ))}

        {isLoading && <div>Thinking...</div>}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleSend}
          className="bg-black text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}