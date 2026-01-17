import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongo";

export async function GET() {
  const db = await getDb();
  const col = db.collection("applications");

  const stats = {
    totalMatched: await col.countDocuments({}), // simple
    totalApplied: await col.countDocuments({ status: "applied" }),
    totalFailed: await col.countDocuments({ status: "failed" }),
    totalIncomplete: await col.countDocuments({ status: "incomplete" })
  };

  return NextResponse.json(stats);
}
