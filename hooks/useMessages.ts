"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useMessages(slug: string, conversationId: string | null) {
  return useQuery({
    queryKey: ["messages", conversationId],
    enabled: !!conversationId,
    queryFn: async () => {
      const res = await axios.get(
        `/api/${slug}/messages?conversationId=${conversationId}`
      );
      return res.data;
    },
  });
}