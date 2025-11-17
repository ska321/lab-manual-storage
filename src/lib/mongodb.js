import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) throw new Error("Missing MONGODB_URI");

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  await mongoose.connect(MONGODB_URI, {
    dbName: "labmanuals",
  });

  isConnected = true;
  console.log("MongoDB Connected");
}

// Admin schema
const AdminSchema = new mongoose.Schema({
  username: String,
  password: String,
});

// Manual schema
const ManualSchema = new mongoose.Schema({
  title: String,
  filename: String,
  createdAt: { type: Date, default: Date.now },
});

export const Admin =
  mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

export const Manual =
  mongoose.models.Manual || mongoose.model("Manual", ManualSchema);
