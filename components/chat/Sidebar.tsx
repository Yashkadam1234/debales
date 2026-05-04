"use client";

import { useState } from "react";
import { useConversations } from "@/hooks/useConversations";
import { useIntegrations } from "@/hooks/useIntegrations";

type Props = {
  slug: string;
  onSelectConversation: (id: string | null) => void;
};

export default function Sidebar({
  slug,
  onSelectConversation,
}: Props) {
  const { data: conversations = [], isLoading } =
    useConversations(slug);

  const { data: integrations = [] } = useIntegrations(slug);

  return (
    <div className="w-64 border-r p-4 space-y-4 bg-white">
      {/* NEW CHAT BUTTON */}
      <button
        className="w-full bg-black text-white p-2 rounded"
        onClick={() => onSelectConversation(null)}
      >
        + New Chat
      </button>

      {/* INTEGRATION STATUS */}
      <div className="space-y-2 border-t pt-3">
        <p className="text-xs font-semibold text-gray-500">
          Integrations
        </p>

        {integrations.map((i: any) => (
          <div
            key={i.name}
            className="flex items-center gap-2 text-sm"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                i.enabled ? "bg-green-500" : "bg-gray-400"
              }`}
            />
            <span>{i.name}</span>
          </div>
        ))}
      </div>

      {/* CONVERSATIONS */}
      <div className="space-y-2 border-t pt-3">
        <p className="text-xs font-semibold text-gray-500">
          Conversations
        </p>

        {isLoading && (
          <p className="text-sm text-gray-400">Loading...</p>
        )}

        {conversations.length === 0 && !isLoading && (
          <p className="text-sm text-gray-400">
            No conversations yet
          </p>
        )}

        {conversations.map((c: any) => (
          <div
            key={c._id}
            className="p-2 border rounded cursor-pointer hover:bg-gray-50"
            onClick={() => onSelectConversation(c._id)}
          >
            <p className="text-sm font-medium truncate">
              {c.title || "Untitled"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}