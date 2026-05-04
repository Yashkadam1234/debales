"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useDashboardConfig(slug: string) {
  return useQuery({
    queryKey: ["dashboardConfig", slug],
    queryFn: async () => {
      const res = await axios.get(`/api/${slug}/dashboard`);
      return res.data;
    },
  });
}