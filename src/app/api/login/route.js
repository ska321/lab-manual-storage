import { connectDB, Admin } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();

  try {
    const { username, password } = await req.json();

    const admin = await Admin.findOne({ username, password });

    if (!admin) {
      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
