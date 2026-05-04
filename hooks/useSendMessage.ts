"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useSendMessage(slug: string, conversationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (message: string) => {
      const res = await axios.post(`/api/${slug}/chat`, {
        message,
        conversationId,
      });
      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["conversations", slug],
      });

      queryClient.invalidateQueries({
        queryKey: ["messages", conversationId],
      });
    },
  });
}