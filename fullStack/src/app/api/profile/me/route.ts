import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectToDB } from "@/lib/db";
import User from "@/models/Users";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDB();

    const user = await User.findOne({ clerkUserId: userId }).lean();

    return NextResponse.json({
      success: true,
      user: user || null,
    });
  } catch (err: any) {
    console.error("PROFILE ME ERROR:", err.message);
    return NextResponse.json(
      { error: "Failed to load profile", details: err.message },
      { status: 500 }
    );
  }
}
