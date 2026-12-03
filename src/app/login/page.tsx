"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, UserPlus } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export default function LoginPage() {
  const { lang, refreshUser } = useApp();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed");
        return;
      }
      await refreshUser();
      router.push("/profile");
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "google" }),
      });
      if (res.ok) {
        await refreshUser();
        router.push("/profile");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-6 animate-fade-up">
      <div className="rounded-3xl bg-white dark:bg-[#0d1c16] border border-emerald-900/10 dark:border-emerald-400/15 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center space-y-1">
          <div className="text-3xl">🌙</div>
          <h1 className="text-2xl font-bold text-emerald-950 dark:text-emerald-50">
            {mode === "login"
              ? lang === "bn"
                ? "আমার দ্বীন অ্যাকাউন্টে প্রবেশ করুন"
                : "Sign in to AmarDeen"
              : lang === "bn"
              ? "নতুন অ্যাকাউন্ট তৈরি করুন"
              : "Create an AmarDeen Account"}
          </h1>
          <p className="text-xs text-slate-500">
            {lang === "bn"
              ? "আপনার বুকমার্ক, যিকির ও আমলের ইতিহাস সংরক্ষণ করুন"
              : "Sync your bookmarks, Dhikr, and Daily Amal progress"}
          </p>
        </div>

        <button
          type="button"
          onClick={googleLogin}
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <span>G</span>
          <span>{lang === "bn" ? "Google দিয়ে চালিয়ে যান" : "Continue with Google"}</span>
        </button>

        <div className="relative flex items-center justify-center text-xs text-slate-400">
          <span className="bg-white dark:bg-[#0d1c16] px-2 z-10">
            {lang === "bn" ? "অথবা ইমেইল দিয়ে" : "or with email"}
          </span>
          <div className="absolute inset-x-0 h-px bg-emerald-900/10" />
        </div>

        <form onSubmit={submit} className="space-y-4">
          {mode === "register" && (
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === "bn" ? "আপনার নাম" : "Full Name"}
              className="w-full px-4 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent text-sm"
            />
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={lang === "bn" ? "ইমেইল" : "Email Address"}
            className="w-full px-4 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent text-sm"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={lang === "bn" ? "পাসওয়ার্ড (সর্বনিম্ন ৬ অক্ষর)" : "Password (min 6 chars)"}
            className="w-full px-4 py-2.5 rounded-xl border border-emerald-900/15 dark:border-emerald-400/20 bg-transparent text-sm"
          />

          {error && (
            <div className="text-xs text-red-600 dark:text-red-400 bg-red-500/10 p-2.5 rounded-xl">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {mode === "login" ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            <span>
              {mode === "login"
                ? lang === "bn"
                  ? "লগইন করুন"
                  : "Sign In"
                : lang === "bn"
                ? "রেজিস্টার করুন"
                : "Create Account"}
            </span>
          </button>
        </form>

        <div className="text-center text-xs">
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
          >
            {mode === "login"
              ? lang === "bn"
                ? "অ্যাকাউন্ট নেই? নতুন তৈরি করুন"
                : "Need an account? Register"
              : lang === "bn"
              ? "আগে থেকেই অ্যাকাউন্ট আছে? লগইন করুন"
              : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
