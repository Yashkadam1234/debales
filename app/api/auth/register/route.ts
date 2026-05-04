import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { Project } from "@/lib/models/Project";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields required" },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    // 🔥 FIX DUPLICATE SLUG ISSUE
    const baseSlug = name.toLowerCase().replace(/\s+/g, "-");

    const existingProject = await Project.findOne({
      slug: baseSlug,
    });

    const slug = existingProject
      ? `${baseSlug}-${Date.now()}`
      : baseSlug;

    const project = await Project.create({
      name: `${name}'s Project`,
      slug,
      description: "Auto created project",
    });

    const user = await User.create({
      name,
      email,
      password,
      role: "member",
      projectId: project._id,
    });

    return NextResponse.json({
      message: "User created",
      user,
      project,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}