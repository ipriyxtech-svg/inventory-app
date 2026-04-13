"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password) {
      setMsg("❌ Fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg("❌ " + (data.error || "Registration failed"));
        return;
      }

      setMsg("✅ Registered Successfully");

      setTimeout(() => {
        window.location.href = "/login";
      }, 1000);

    } catch (err) {
      setMsg("❌ Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4
      bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white">

      {/* CARD */}
      <div className="w-full max-w-sm sm:max-w-md p-6 sm:p-8 
        backdrop-blur-xl bg-white/10 border border-white/20 
        rounded-3xl shadow-2xl relative">

        {/* Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 opacity-20 blur-2xl rounded-3xl"></div>

        <div className="relative z-10">

          {/* TITLE */}
          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
            📝 Register
          </h1>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 p-3 rounded-xl 
            bg-black/30 border border-white/20 
            focus:outline-none focus:ring-2 focus:ring-green-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-5 p-3 rounded-xl 
            bg-black/30 border border-white/20 
            focus:outline-none focus:ring-2 focus:ring-green-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* BUTTON */}
          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold
            bg-gradient-to-r from-green-500 to-emerald-600 
            hover:scale-[1.03] active:scale-95
            transition-all duration-200 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>

          {/* MESSAGE */}
          {msg && (
            <p className="text-center mt-4 text-sm text-gray-300">
              {msg}
            </p>
          )}

          {/* LOGIN LINK */}
          <p className="text-center mt-4 text-sm text-gray-400">
            Already have account?{" "}
            <a
              href="/login"
              className="text-green-400 hover:underline"
            >
              Login
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}