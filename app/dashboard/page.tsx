"use client";

import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Product = {
  _id?: string;
  name: string;
  qty: number;
};

type Order = {
  _id: string;
  productId: any;
  qty: number;
  status: string;
};

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    setRole(savedRole);
    loadData();
  }, []);

  const loadData = async () => {
    await Promise.all([fetchProducts(), fetchOrders()]);
  };

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(Array.isArray(data) ? data : []);
  };

  const fetchOrders = async () => {
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(Array.isArray(data) ? data : []);
  };

  const addProduct = async () => {
    if (!name || !qty) return alert("Fill all fields");

    setLoading(true);

    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, qty: Number(qty) }),
    });

    setName("");
    setQty("");
    await fetchProducts();
    setLoading(false);
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Delete product?")) return;

    await fetch("/api/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  const createOrder = async (productId: string) => {
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, qty: 1 }),
    });

    fetchOrders();
  };

  const updateStatus = async (id: string, status: string) => {
    if (role !== "admin") return alert("Admin only 🚫");

    await fetch("/api/orders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });

    setOrders((prev) =>
      prev.map((o) => (o._id === id ? { ...o, status } : o))
    );
  };

  const deleteOrder = async (id: string) => {
    if (role !== "admin") return alert("Admin only 🚫");

    if (!confirm("Delete this order?")) return;

    await fetch("/api/orders", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setOrders((prev) => prev.filter((o) => o._id !== id));
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const statusColor = (s: string) => {
    if (s === "pending") return "text-yellow-400";
    if (s === "shipped") return "text-blue-400";
    if (s === "delivered") return "text-green-400";
    return "text-gray-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0f172a] to-[#020617] text-white flex justify-center items-center px-3 sm:px-6">

      <div className="w-full max-w-6xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-4 sm:p-8 shadow-2xl">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
            🚀 Supply Chain Pro
          </h1>

          <button onClick={logout} className="bg-red-500 px-4 py-2 rounded-lg">
            Logout
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <Stat title="Products" value={products.length} />
          <Stat title="Orders" value={orders.length} />
          <Stat title="Role" value={role} />
        </div>

        {/* CHART */}
        <div className="mb-6 w-full overflow-x-auto">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={products}>
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="qty" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ADD */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product"
            className="flex-1 p-2 bg-black/30 border rounded"
          />

          <input
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder="Qty"
            className="w-full sm:w-24 p-2 bg-black/30 border rounded"
          />

          <button onClick={addProduct} className="bg-blue-500 px-4 py-2 rounded">
            {loading ? "..." : "Add"}
          </button>
        </div>

        {/* PRODUCTS */}
        <div className="space-y-3 mb-6">
          {products.map((p) => (
            <div key={p._id} className="flex flex-col sm:flex-row sm:justify-between gap-2 bg-white/10 p-3 rounded">
              <span>{p.name} ({p.qty})</span>

              <div className="flex gap-2">
                <button onClick={() => createOrder(p._id!)} className="bg-purple-500 px-3 py-1 rounded">
                  Order
                </button>

                <button onClick={() => deleteProduct(p._id!)} className="bg-red-500 px-3 py-1 rounded">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ORDERS */}
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o._id} className="flex flex-col sm:flex-row sm:justify-between gap-2 bg-white/10 p-3 rounded">

              <span>
                {o.productId?.name} -
                <span className={`ml-2 ${statusColor(o.status)}`}>
                  {o.status}
                </span>
              </span>

              <div className="flex flex-wrap gap-2">
                <button onClick={() => updateStatus(o._id, "shipped")} className="bg-yellow-500 px-3 py-1 rounded">
                  Ship
                </button>

                <button onClick={() => updateStatus(o._id, "delivered")} className="bg-green-500 px-3 py-1 rounded">
                  Deliver
                </button>

                <button onClick={() => deleteOrder(o._id)} className="bg-red-600 px-3 py-1 rounded">
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

function Stat({ title, value }: any) {
  return (
    <div className="bg-white/10 p-4 rounded-xl border border-white/20">
      <p className="text-sm text-gray-400">{title}</p>
      <h2 className="text-xl sm:text-2xl font-bold">{value}</h2>
    </div>
  );
}