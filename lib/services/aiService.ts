// lib/services/aiService.ts

import { GoogleGenerativeAI } from "@google/generative-ai";

/* ================= TYPES ================= */

type Role = "user" | "assistant";

type Message = {
  role: Role;
  content: string;
};

type Integration = {
  name: string;
  enabled: boolean;
  mockData?: any;
};

export type ProductType = "AI_SALES_ASSISTANT" | "AI_SUPPORT";

type AIResponse = {
  reply: string;
  steps: string[];
};

/* ================= INIT GEMINI ================= */

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY as string
);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

/* ================= SYSTEM PROMPTS ================= */

function getSystemPrompt(productType: ProductType) {
  if (productType === "AI_SALES_ASSISTANT") {
    return `You are an AI sales assistant. Help users understand their sales data and provide insights. Be concise and actionable.`;
  }

  return `You are an AI support assistant. Help users resolve their issues efficiently. Be clear, polite, and solution-oriented.`;
}

/* ================= MAIN FUNCTION ================= */

export async function callGemini(
  messages: Message[],
  integrations: Integration[],
  productType: ProductType
): Promise<AIResponse> {
  const steps: string[] = [];

  try {
    /* ---------- SYSTEM PROMPT ---------- */
    let systemPrompt = getSystemPrompt(productType);

    /* ---------- INTEGRATION CONTEXT ---------- */
    const contextChunks: string[] = [];

    integrations.forEach((integration) => {
      if (!integration.enabled) return;

      steps.push(`Checking ${integration.name} integration...`);

      if (integration.name === "Shopify") {
        steps.push("Fetching Shopify order data...");
        contextChunks.push(
          `Shopify Data: ${JSON.stringify(integration.mockData)}`
        );
      }

      if (integration.name === "CRM") {
        steps.push("Fetching CRM leads data...");
        contextChunks.push(
          `CRM Data: ${JSON.stringify(integration.mockData)}`
        );
      }
    });

    if (contextChunks.length > 0) {
      systemPrompt += `\n\nUse the following integration data when relevant:\n${contextChunks.join(
        "\n"
      )}`;
    }

    /* ---------- FORMAT CHAT HISTORY ---------- */
    const formattedMessages = messages.map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    /* ---------- GEMINI CALL ---------- */
    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: systemPrompt }],
        },
        ...formattedMessages,
      ],
    });

    const reply =
      result.response.text() ||
      "I'm not sure how to respond to that.";

    return {
      reply,
      steps,
    };
  } catch (error: any) {
    console.error("Gemini API Error:", error);

    /* ---------- RATE LIMIT HANDLING ---------- */
    if (
      error?.status === 429 ||
      error?.message?.includes("rate limit")
    ) {
      return {
        reply:
          "I am temporarily unable to process your request. Please try again in a moment.",
        steps,
      };
    }

    /* ---------- GENERIC FALLBACK ---------- */
    return {
      reply:
        "Something went wrong while processing your request. Please try again.",
      steps,
    };
  }
}