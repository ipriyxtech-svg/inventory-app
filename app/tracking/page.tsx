"use client";

import { useEffect, useState } from "react";

export default function TrackingPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(data);
  };

  const getColor = (status: string) => {
    if (status === "pending") return "bg-yellow-500";
    if (status === "shipped") return "bg-blue-500";
    if (status === "delivered") return "bg-green-500";
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-8">

      <h1 className="text-3xl font-bold mb-6">🚚 Order Tracking</h1>

      <div className="w-full max-w-3xl space-y-4">

        {orders.map((o) => (
          <div
            key={o._id}
            className="bg-white/10 p-4 rounded-xl border border-white/20"
          >
            <p className="font-semibold">{o.productId?.name}</p>

            <div className="flex gap-3 mt-2">
              <span className={`px-3 py-1 rounded ${getColor(o.status)}`}>
                {o.status}
              </span>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}