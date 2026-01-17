import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import User from "@/models/Users";
import { encrypt } from "@/lib/encryption";
import { connectToDB } from "@/lib/db";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { portal, email, password } = await req.json();
  await connectToDB();

  const encPassword = encrypt(password);

  const updated = await User.findOneAndUpdate(
    { clerkUserId: userId },
    {
      $set: {
        [`credentials.${portal}.email`]: email,
        [`credentials.${portal}.password`]: encPassword,
      },
    },
    { new: true, upsert: true }
  ).lean();

  return NextResponse.json({
    credentials: updated.credentials,
  });
}
