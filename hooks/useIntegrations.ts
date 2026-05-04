"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useIntegrations(slug: string) {
  return useQuery({
    queryKey: ["integrations", slug],
    queryFn: async () => {
      const res = await axios.get(`/api/${slug}/integrations`);
      return res.data;
    },
  });
}