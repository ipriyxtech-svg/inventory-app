import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secret123";

export async function POST(req: Request) {
  await connectDB();

  try {
    const { email, password } = await req.json();

    // ❌ Validation
    if (!email || !password) {
      return Response.json(
        { error: "Email and password required" },
        { status: 400 }
      );
    }

    // 🔍 Find user
    const user = await User.findOne({ email });

    if (!user) {
      return Response.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // 🔐 Password check
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return Response.json(
        { error: "Wrong password" },
        { status: 401 }
      );
    }

    // 🔥 Token (with role)
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      SECRET,
      { expiresIn: "7d" }
    );

    return Response.json({
      token,
      role: user.role,
      email: user.email,
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);

    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}