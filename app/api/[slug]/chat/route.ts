import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

import { Project } from "@/lib/models/Project";
import ProductInstance from "@/lib/models/ProductInstance";
import Conversation from "@/lib/models/Conversation";
import { Message } from "@/lib/models/Message";
import User from "@/lib/models/User";

import { generateAIResponse } from "@/lib/ai";

export async function POST(req: Request, context: any) {
  try {
    await connectDB();

    const slug = context.params.slug;

    const { message, history = [], conversationId } = await req.json();

    /* ================= PROJECT ================= */
    const project = await Project.findOne({ slug });

    console.log("📦 Project slug:", slug);
    console.log("📦 Project found:", project?._id);

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    /* ================= USER (FIXED + FALLBACK) ================= */
    let user = await User.findOne({ projectId: project._id });

    console.log("👤 Searching user with projectId:", project._id);
    console.log("👤 Found user:", user?._id);

    // ✅ AUTO FIX (prevents crash if missing)
    if (!user) {
      console.log("⚠️ No user found — creating fallback user");

      user = await User.create({
        name: "Auto User",
        email: `${slug}@demo.com`,
        password: "123456", // ⚠️ replace with hashed in prod
        projectId: project._id,
        role: "member",
      });
    }

    const userId = user._id;

    /* ================= PRODUCT INSTANCE ================= */
    const productInstance = await ProductInstance.findOne({
      projectId: project._id,
    });

    if (!productInstance) {
      return NextResponse.json(
        { error: "No product instance found" },
        { status: 404 }
      );
    }

    /* ================= CONVERSATION ================= */
    let conversation = null;

    if (conversationId) {
      conversation = await Conversation.findOne({
        _id: conversationId,
        projectId: project._id,
      });
    }

    if (!conversation) {
      conversation = await Conversation.create({
        projectId: project._id,
        productInstanceId: productInstance._id,
        userId,
        title: message?.slice(0, 40) || "New Chat",
      });
    }

    /* ================= SAVE USER MESSAGE ================= */
    await Message.create({
      conversationId: conversation._id,
      role: "user",
      content: message,
    });

    /* ================= INTEGRATIONS ================= */
    const integrations = productInstance.integrations || [];

    console.log("🔥 Integrations sent to AI:", integrations);

    const systemPrompt = `
You are an AI assistant.

Project: ${project.name}

Integrations:
${JSON.stringify(integrations, null, 2)}
`;

    /* ================= AI RESPONSE ================= */
    const reply = await generateAIResponse({
      message,
      systemPrompt,
      history,
      integrations,
    });

    /* ================= SAVE ASSISTANT MESSAGE ================= */
    await Message.create({
      conversationId: conversation._id,
      role: "assistant",
      content: reply,
    });

    return NextResponse.json({
      reply,
      conversationId: conversation._id.toString(),
    });

  } catch (error: any) {
    console.error("❌ Chat API Error:", error);

    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}