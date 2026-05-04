import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const email = body.email?.toLowerCase().trim();
    const password = body.password?.trim();

    console.log("🔐 Login attempt:", email);

    const user = await User.findOne({ email });

    console.log("👤 Found user:", user?.email);

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 401 }
      );
    }

    if (!user.password) {
      return NextResponse.json(
        { error: "Password missing. Re-seed DB." },
        { status: 401 }
      );
    }

    if (user.password !== password) {
      console.log("❌ Password mismatch:", {
        input: password,
        db: user.password,
      });

      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    console.log("✅ Login success:", user.email);

    return NextResponse.json({
      id: user._id,
      email: user.email,
      role: user.role,
      projectId: user.projectId,
    });

  } catch (err: any) {
    console.error("❌ Login error:", err);

    return NextResponse.json(
      { error: err.message },
      { status: 400 }
    );
  }
}