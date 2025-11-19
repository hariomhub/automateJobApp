import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectToDB } from "@/lib/db";
import User from "@/models/Users"; 
import cloudinary from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ⚠️ Cloudinary check
    if (!cloudinary) {
      return NextResponse.json(
        { error: "Cloudinary not configured" },
        { status: 500 }
      );
    }

    const form = await req.formData();
    const file = form.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Only PDF allowed" },
        { status: 400 }
      );
    }

    // Convert to base64 data URI
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const dataUri = `data:application/pdf;base64,${buffer.toString("base64")}`;

    // Upload to Cloudinary with correct resource_type
    const uploaded = await cloudinary.uploader.upload(dataUri, {
      folder: "resumes",
      resource_type: "raw",
    });

    const resumeURL = uploaded.secure_url;

    await connectToDB();

    const updatedUser = await User.findOneAndUpdate(
      { clerkUserId: userId },
      { resumeURL },
      { new: true, upsert: true }
    ).lean();

    return NextResponse.json({
      success: true,
      resumeURL,
      user: updatedUser,
    });
  } catch (err: any) {
    console.error("UPLOAD ERROR:", err);
    return NextResponse.json(
      { error: "Upload failed", details: err.message },
      { status: 500 }
    );
  }
}
