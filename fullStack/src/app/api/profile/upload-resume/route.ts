import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectToDB } from "@/lib/db";
import User from "@/models/Users";
import cloudinary from "@/lib/cloudinary";

const cloud = cloudinary!;

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const form = await req.formData();
    const file = form.get("file") as File | null;
    if (!file)
      return NextResponse.json({ error: "No file provided" }, { status: 400 });

    if (file.type !== "application/pdf")
      return NextResponse.json({ error: "Only PDF allowed" }, { status: 400 });

    console.log("---- FILE DEBUG ----");
    console.log("Name:", file.name);
    console.log("Type:", file.type);
    console.log("Size:", file.size);


    // Convert file → correct base64 PDF
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Pdf = `data:application/pdf;base64,${buffer.toString("base64")}`;

    // Upload using Cloudinary's recommended serverless-safe upload
    const result = await cloud.uploader.upload(base64Pdf, {
      folder: "resumes",
      resource_type: "raw",
      type:"upload",
      format: "pdf",
    });

    const resumeURL = result.secure_url;
    const resumePublicId = result.public_id;

    await connectToDB();

    const updatedUser = await User.findOneAndUpdate(
      { clerkUserId: userId },
      { resumeURL, resumePublicId },
      { new: true, upsert: true }
    ).lean();

    return NextResponse.json({
      success: true,
      resumeURL,
      resumePublicId,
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
