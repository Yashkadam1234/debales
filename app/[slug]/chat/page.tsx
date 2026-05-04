"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useMessages } from "@/hooks/useMessages";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Conversation = {
  _id: string;
  title: string;
  createdAt: string;
};

export default function ChatPage({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug;

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  /* ================= FETCH CONVERSATIONS ================= */
  useEffect(() => {
    if (!slug) return;

    const fetchConversations = async () => {
      try {
        const res = await axios.get(`/api/${slug}/conversations`);
        setConversations(res.data || []);

        if (res.data.length > 0) {
          setActiveConversation(res.data[0]._id);
        } else {
          setActiveConversation(null);
        }
      } catch (err) {
        console.error("❌ Failed to load conversations", err);
      }
    };

    fetchConversations();
  }, [slug]);

  /* ================= FETCH MESSAGES ================= */
  const { data: fetchedMessages } = useMessages(slug, activeConversation);

  useEffect(() => {
    if (fetchedMessages) {
      setMessages(fetchedMessages);
    }
  }, [fetchedMessages]);

  /* ================= SCROLL ================= */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ================= NEW CHAT ================= */
  const handleNewChat = async () => {
    try {
      const res = await axios.post(`/api/${slug}/conversations`, {
        title: "New Chat",
      });

      const newConv = res.data;

      setConversations((prev) => [newConv, ...prev]);
      setActiveConversation(newConv._id);
      setMessages([]);
    } catch (err) {
      console.error("❌ Failed to create conversation", err);
    }
  };

  /* ================= SEND MESSAGE ================= */
  const handleSend = async () => {
    if (!input.trim() || !activeConversation) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
      { role: "assistant", content: "Thinking..." },
    ]);

    setInput("");

    try {
      const res = await axios.post(`/api/${slug}/chat`, {
        message: userMessage,
        conversationId: activeConversation,
        history: messages,
      });

      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: "assistant", content: res.data.reply },
      ]);
    } catch (err) {
      console.error("❌ Chat error:", err);

      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: "assistant", content: "Error getting response" },
      ]);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">

      {/* SIDEBAR */}
      <div className="w-80 border-r bg-white p-4 flex flex-col">
        <button
          className="bg-blue-600 text-white py-2 rounded mb-4"
          onClick={handleNewChat}
        >
          + New Chat
        </button>

        <div className="space-y-2 overflow-y-auto">
          {conversations.map((conv) => (
            <div
              key={conv._id}
              onClick={() => setActiveConversation(conv._id)}
              className={`p-3 rounded cursor-pointer border ${
                activeConversation === conv._id
                  ? "bg-blue-100 border-blue-500"
                  : "hover:bg-gray-100"
              }`}
            >
              <div className="font-medium">{conv.title}</div>

              <div className="text-xs text-gray-500">
                {new Date(conv.createdAt).toLocaleDateString("en-IN")}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col">

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-400 mt-20">
              Start a conversation 🚀
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-md p-3 rounded-lg ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                <p>{msg.content}</p>
              </div>
            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {/* INPUT */}
        <div className="border-t p-4 flex gap-2 bg-white">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border rounded px-3 py-2"
            placeholder="Ask something..."
          />

          <button
            onClick={handleSend}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}