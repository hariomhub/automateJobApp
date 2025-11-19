import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectToDB } from "@/lib/db";
import User from "@/models/Users";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, email, phone, skills, experience, preferences } = body;

    await connectToDB();

    const updatedUser = await User.findOneAndUpdate(
      { clerkUserId: userId },
      {
        clerkUserId: userId,
        name,
        email,
        phone,
        skills: Array.isArray(skills) ? skills : [],
        experience: Number(experience),
        preferences,
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    ).lean();

    return NextResponse.json({
      success: true,
      user: updatedUser,
    });
  } catch (err: any) {
    console.error("PROFILE SAVE ERROR:", err);
    return NextResponse.json(
      { error: "Failed to save profile", details: err.message },
      { status: 500 }
    );
  }
}
