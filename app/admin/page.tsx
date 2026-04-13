"use client";

import { useEffect, useState } from "react";

type User = {
  _id: string;
  email: string;
  role: string;
};

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);

  // 🔐 Check admin
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "admin") {
      alert("Access denied");
      window.location.href = "/dashboard";
    } else {
      fetchUsers();
    }
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();

      // ✅ FIX: only set if array
      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        console.log("API ERROR:", data);
        setUsers([]);
      }

    } catch (err) {
      console.log("FETCH ERROR:", err);
      setUsers([]);
    }
  };

  const makeAdmin = async (id: string) => {
    await fetch("/api/admin/users", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ id }),
    });

    fetchUsers();
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black text-white">

      <div className="w-full max-w-4xl p-8 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">

        <h1 className="text-3xl font-bold mb-6">🛠 Admin Panel</h1>

        {/* ✅ SAFE CHECK */}
        {!Array.isArray(users) || users.length === 0 ? (
          <p className="text-gray-400">No users found</p>
        ) : (
          users.map((u) => (
            <div
              key={u._id}
              className="flex justify-between bg-white/10 p-3 rounded mb-2"
            >
              <span>
                {u.email} ({u.role})
              </span>

              {u.role !== "admin" && (
                <button
                  onClick={() => makeAdmin(u._id)}
                  className="bg-green-500 px-3 rounded"
                >
                  Make Admin
                </button>
              )}
            </div>
          ))
        )}

      </div>
    </div>
  );
}