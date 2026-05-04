"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useUpdateDashboardConfig(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: any) => {
      const res = await axios.post(`/api/${slug}/dashboard`, config);
      return res.data;
    },

    onMutate: async (newConfig) => {
      await queryClient.cancelQueries({
        queryKey: ["dashboardConfig", slug],
      });

      const prev = queryClient.getQueryData([
        "dashboardConfig",
        slug,
      ]);

      queryClient.setQueryData(
        ["dashboardConfig", slug],
        newConfig
      );

      return { prev };
    },

    onError: (_err, _newConfig, context) => {
      queryClient.setQueryData(
        ["dashboardConfig", slug],
        context?.prev
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["dashboardConfig", slug],
      });
    },
  });
}