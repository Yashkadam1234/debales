// hooks/useDashboard.ts

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useDashboard(slug: string) {
  return useQuery({
    queryKey: ["dashboard", slug],
    queryFn: async () => {
      const res = await axios.get(`/api/${slug}/dashboard`);
      return res.data;
    }
  });
}