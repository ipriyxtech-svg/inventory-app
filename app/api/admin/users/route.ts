import { connectDB } from "@/lib/db";
import User from "@/models/User";

// ✅ GET USERS (NO AUTH FOR NOW)
export async function GET() {
  await connectDB();

  try {
    const users = await User.find();
    return Response.json(users); // MUST ARRAY
  } catch (err) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

// ✅ MAKE ADMIN
export async function PUT(req: Request) {
  await connectDB();

  const { id } = await req.json();

  await User.findByIdAndUpdate(id, { role: "admin" });

  return Response.json({ success: true });
}