"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useConversations(slug: string) {
  return useQuery({
    queryKey: ["conversations", slug],
    queryFn: async () => {
      const res = await axios.get(`/api/${slug}/conversations`);
      return res.data;
    },
  });
}