import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

// GET
export async function GET() {
  await connectDB();

  try {
    const products = await Product.find();
    return Response.json(products);
  } catch (error) {
    console.log("GET ERROR:", error);
    return Response.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

// POST (🔥 FIXED)
export async function POST(req: Request) {
  await connectDB();

  try {
    const body = await req.json();

    console.log("BODY:", body); // 🔥 DEBUG

    if (!body.name || !body.qty) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const product = await Product.create({
      name: body.name,
      qty: Number(body.qty), // 🔥 IMPORTANT FIX
    });

    console.log("CREATED:", product); // 🔥 DEBUG

    return Response.json(product);
  } catch (error) {
    console.log("🔥 CREATE ERROR:", error); // 🔥 MAIN ERROR
    return Response.json({ error: "Failed to create" }, { status: 500 });
  }
}

// DELETE
export async function DELETE(req: Request) {
  await connectDB();

  try {
    const { id } = await req.json();

    if (!id) {
      return Response.json({ error: "ID required" }, { status: 400 });
    }

    await Product.findByIdAndDelete(id);

    return Response.json({ success: true });
  } catch (error) {
    console.log("DELETE ERROR:", error);
    return Response.json({ error: "Failed to delete" }, { status: 500 });
  }
}