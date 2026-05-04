"use client";

import { useState } from "react";
import { useToggleIntegration } from "@/hooks/useToggleIntegration";
import { useIntegrations } from "@/hooks/useIntegrations";

type Props = {
  slug: string;
};

export default function IntegrationManager({ slug }: Props) {
  const { data, isLoading } = useIntegrations(slug);
  const toggleMutation = useToggleIntegration(slug);

  if (isLoading) return <div>Loading integrations...</div>;

  return (
    <div className="space-y-4">
      {data?.map((i: any) => (
        <div
          key={i.name}
          className="border p-4 rounded flex items-center justify-between"
        >
          <div>
            <h3 className="font-semibold">{i.name}</h3>

            {/* Shopify */}
            {i.name === "Shopify" && (
              <p className="text-sm text-gray-500">
                Orders: {i.mockData?.orders} | Revenue: $
                {i.mockData?.revenue}
              </p>
            )}

            {/* CRM */}
            {i.name === "CRM" && (
              <p className="text-sm text-gray-500">
                Leads: {i.mockData?.leads} | Conversions:{" "}
                {i.mockData?.conversions}
              </p>
            )}
          </div>

          <button
            onClick={() =>
              toggleMutation.mutate({
                name: i.name,
                enabled: !i.enabled,
              })
            }
            className={`px-3 py-1 rounded text-white ${
              i.enabled ? "bg-green-600" : "bg-gray-400"
            }`}
          >
            {i.enabled ? "Enabled" : "Disabled"}
          </button>
        </div>
      ))}
    </div>
  );
}