import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Project } from "@/lib/models/Project";
import Conversation from "@/lib/models/Conversation";
import User from "@/lib/models/User";
import ProductInstance from "@/lib/models/ProductInstance";

/* ================= GET CONVERSATIONS ================= */
export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();

    const project = await Project.findOne({ slug: params.slug });

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    console.log("🔍 Fetching conversations for project:", project._id);

    const conversations = await Conversation.find({
      projectId: project._id,
    }).sort({ createdAt: -1 });

    conversations.forEach((c: any) =>
      console.log("🧠 Conversation projectId:", c.projectId)
    );

    return NextResponse.json(
      conversations.map((c: any) => ({
        _id: c._id.toString(),
        title: c.title,
        createdAt: c.createdAt,
      }))
    );
  } catch (err: any) {
    console.error("GET conversations error:", err);

    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

/* ================= CREATE CONVERSATION ================= */
export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB();

    const body = await req.json();
    const { title } = body;

    const project = await Project.findOne({ slug: params.slug });

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    console.log("🧩 Project ID:", project._id);

    // ✅ STRICT (NO FALLBACKS)
    const user = await User.findOne({ projectId: project._id });
    const productInstance = await ProductInstance.findOne({
      projectId: project._id,
    });

    if (!user || !productInstance) {
      return NextResponse.json(
        { error: "Missing user or productInstance for this project" },
        { status: 400 }
      );
    }

    const conversation = await Conversation.create({
      projectId: project._id,
      userId: user._id,
      productInstanceId: productInstance._id,
      title: title || "New Chat",
    });

    return NextResponse.json({
      _id: conversation._id.toString(),
      title: conversation.title,
      createdAt: conversation.createdAt,
    });

  } catch (err: any) {
    console.error("❌ POST conversation error:", err);

    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}