import { connectDB, Manual } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const manuals = await Manual.find().sort({ createdAt: -1 });
  return NextResponse.json(manuals);
}
