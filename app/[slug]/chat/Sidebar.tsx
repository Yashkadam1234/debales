"use client";

import { useState } from "react";

export default function Sidebar({ slug, onSelectConversation }: any) {
  const [conversations, setConversations] = useState<any[]>([]);

  return (
    <div className="w-64 border-r p-4 space-y-4">
      <button
        className="w-full bg-black text-white p-2 rounded"
        onClick={() => onSelectConversation(null)}
      >
        + New Chat
      </button>

      <div className="space-y-2">
        {conversations.map((c) => (
          <div
            key={c._id}
            className="p-2 border rounded cursor-pointer"
            onClick={() => onSelectConversation(c._id)}
          >
            {c.title || "Untitled"}
          </div>
        ))}
      </div>
    </div>
  );
}