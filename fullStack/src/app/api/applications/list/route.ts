import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongo";

export async function GET() {
  const db = await getDb();
  const apps = await db
    .collection("applications")
    .find({})
    .sort({ updatedAt: -1 })
    .limit(200)
    .toArray();

  return NextResponse.json(apps);
}
