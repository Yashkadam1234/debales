"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useToggleIntegration(slug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      name: string;
      enabled: boolean;
    }) => {
      const res = await axios.post(
        `/api/${slug}/integrations/toggle`,
        payload
      );
      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["integrations", slug],
      });
    },
  });
}