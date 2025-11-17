import { connectDB, Admin } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();
  try {
    const { username, password } = await req.json();

    const existing = await Admin.findOne({ username });
    if (existing) {
      return NextResponse.json(
        { error: "Username already exists" },
        { status: 400 }
      );
    }

    await Admin.create({ username, password });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}
