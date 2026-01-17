import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongo";

export async function POST(req: Request) {
  const { jobId, status, message } = await req.json();

  if (!jobId) {
    return NextResponse.json({ ok: false, error: "jobId missing" }, { status: 400 });
  }

  const db = await getDb();
  const now = new Date();

  await db.collection("applications").updateOne(
    { jobId },
    {
      $set: { status, message, updatedAt: now },
      $setOnInsert: { jobId, createdAt: now }
    },
    { upsert: true }
  );

  // optional: keep applyQueue synced
  await db.collection("applyQueue").updateOne(
    { jobId },
    { $set: { status } },
    { upsert: false }
  );

  return NextResponse.json({ ok: true });
}
