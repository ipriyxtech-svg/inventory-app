import { connectDB } from "@/lib/db";
import Order from "@/models/Order";


// ✅ GET all orders
export async function GET() {
  await connectDB();

  try {
    const orders = await Order.find().populate("productId");

    return Response.json(orders);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}


// ✅ CREATE order
export async function POST(req: Request) {
  await connectDB();

  try {
    const body = await req.json();

    if (!body.productId || !body.qty) {
      return Response.json(
        { error: "All fields required" },
        { status: 400 }
      );
    }

    const order = await Order.create({
      productId: body.productId,
      qty: body.qty,
      status: "pending", // default
    });

    return Response.json(order);
  } catch (error) {
    return Response.json(
      { error: "Order creation failed" },
      { status: 500 }
    );
  }
}


// ✅ UPDATE status
export async function PUT(req: Request) {
  await connectDB();

  try {
    const { id, status } = await req.json();

    if (!id || !status) {
      return Response.json(
        { error: "ID and status required" },
        { status: 400 }
      );
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return Response.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    return Response.json(order);
  } catch (error) {
    return Response.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}


// ✅ DELETE order
export async function DELETE(req: Request) {
  await connectDB();

  try {
    const { id } = await req.json();

    if (!id) {
      return Response.json(
        { error: "Order ID required" },
        { status: 400 }
      );
    }

    const deleted = await Order.findByIdAndDelete(id);

    if (!deleted) {
      return Response.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Order deleted successfully",
    });
  } catch (error) {
    return Response.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}