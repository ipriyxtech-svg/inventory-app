"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);

      window.location.href = "/dashboard";
    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4
      bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white">

      {/* CARD */}
      <div className="relative w-full max-w-sm sm:max-w-md p-6 sm:p-8 rounded-3xl 
        bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl">

        {/* Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 blur-2xl rounded-3xl"></div>

        <div className="relative z-10">

          {/* TITLE */}
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
            🔐 Login
          </h1>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            className="w-full mb-4 p-3 rounded-xl 
            bg-black/30 border border-white/20 
            focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            className="w-full mb-5 p-3 rounded-xl 
            bg-black/30 border border-white/20 
            focus:outline-none focus:ring-2 focus:ring-purple-500"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* BUTTON */}
          <button
            onClick={login}
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold
            bg-gradient-to-r from-blue-500 to-purple-600 
            hover:scale-[1.03] active:scale-95
            transition-all duration-200 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* REGISTER LINK */}
          <p className="text-sm mt-5 text-center text-gray-400">
            Don't have an account?{" "}
            <a
              href="/register"
              className="text-purple-400 hover:underline"
            >
              Register
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}