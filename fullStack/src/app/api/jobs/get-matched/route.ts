import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongo";

export async function GET() {
  const db = await getDb();
  const jobs = await db
    .collection("raw_jobs")
    .find({ matchScore: { $gte: 60 }, status: "matched" })
    .project({ title: 1, platform: 1, matchScore: 1 })
    .limit(200)
    .toArray();

  return NextResponse.json(jobs);
}
