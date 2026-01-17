import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import User from "@/models/Users";
import { connectToDB } from "@/lib/db";

export async function GET() {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectToDB();

  const user = await User.findOne({ clerkUserId: userId }).lean();

  if (!user) {
    return NextResponse.json({ credentials: {} });
  }

  return NextResponse.json({
    credentials: {
      linkedin: user.credentials?.linkedin || {},
      naukri: user.credentials?.naukri || {},
      indeed: user.credentials?.indeed || {}
    }
  });
}
