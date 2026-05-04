import { GoogleGenerativeAI } from "@google/generative-ai";

/* =========================
   NORMALIZE DATA (FIXED)
========================= */
function normalizeData(input: any) {
  if (!input) return null;

  // If already object → use directly
  if (typeof input === "object") return input;

  // If string → try parsing
  if (typeof input === "string") {
    try {
      return JSON.parse(input);
    } catch {
      return null;
    }
  }

  return null;
}

/* =========================
   FORMAT INTEGRATIONS (FINAL FIX)
========================= */
function formatIntegrationData(integrations: any[]) {
  console.log("🧪 Formatting integrations:", integrations);

  if (!integrations || integrations.length === 0) {
    return "No integration data available";
  }

  const formatted: string[] = [];

  integrations
    .filter((i) => i?.enabled === true)
    .forEach((i) => {
      const data = normalizeData(i.mockData);

      console.log(`🔍 ${i.name} data:`, data);

      if (!data) return;

      /* ===== SHOPIFY ===== */
      if (
        i.name?.toLowerCase() === "shopify" &&
        (data.orders !== undefined || data.revenue !== undefined)
      ) {
        formatted.push(
          `🛒 Shopify → Orders: ${data.orders ?? 0}, Revenue: ₹${Number(
            data.revenue ?? 0
          ).toLocaleString("en-IN")}`
        );
      }

      /* ===== CRM ===== */
      if (
        i.name?.toLowerCase() === "crm" &&
        (data.leads !== undefined || data.conversions !== undefined)
      ) {
        formatted.push(
          `📈 CRM → Leads: ${data.leads ?? 0}, Conversions: ${
            data.conversions ?? 0
          }`
        );
      }
    });

  console.log("✅ Formatted integration output:", formatted);

  return formatted.length
    ? formatted.join(" | ")
    : "No integration data available";
}

/* =========================
   MAIN AI FUNCTION
========================= */
export async function generateAIResponse({
  message,
  systemPrompt,
  history = [],
  integrations = [],
}: {
  message: string;
  systemPrompt: string;
  history?: { role: string; content: string }[];
  integrations?: any[];
}) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) throw new Error("GEMINI_API_KEY not defined");

  const genAI = new GoogleGenerativeAI(apiKey);

  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
  });

  console.log("🔥 Integrations received in AI:", integrations);

  const chatHistory = history.map((h) => ({
    role: h.role === "assistant" ? "model" : "user",
    parts: [{ text: h.content }],
  }));

  const contents = [
    { role: "user", parts: [{ text: systemPrompt }] },
    ...chatHistory,
    { role: "user", parts: [{ text: message }] },
  ];

  try {
    const result = await model.generateContent({ contents });
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error("❌ Gemini Error:", error);

    const fallbackData = formatIntegrationData(integrations);

    if (error?.status === 429 || error?.message?.includes("429")) {
      return `
⚠️ Rate Limit Hit

📊 Live Integration Data:
${fallbackData}

Try again shortly.
      `.trim();
    }

    return `
⚠️ AI Unavailable

📊 Live Integration Data:
${fallbackData}

Please retry.
    `.trim();
  }
}