"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // معالجة الدخول أو التسجيل الحقيقي المتصل بقاعدة البيانات
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;

        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;

        window.location.href = "/dashboard";
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;

        window.location.href = "/dashboard";
      }
    } catch (err: any) {
      setErrorMsg(err.message || "البريد أو كلمة المرور غير صحيحة");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#07070a] text-white flex items-center justify-center p-4 font-sans">
      <div className="bg-gray-900/90 border border-gray-800 p-6 sm:p-8 rounded-2xl w-full max-w-md shadow-2xl backdrop-blur-md">
        <div className="text-center mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center justify-center gap-2">
            <span>📦</span> نظام مخزوني
          </h1>
          <p className="text-xs text-gray-400 mt-2">
            {isSignUp ? "أنشئ حساب متجرك الجديد في ثوانٍ" : "تسجيل الدخول لوحة تحكم متجرك"}
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-950/50 border border-red-800 text-red-300 text-xs p-3 rounded-xl mb-4 text-center">
            {errorMsg}
          </div>
        )}


        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:border-purple-600 outline-none"
              placeholder="store@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">كلمة المرور</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:border-purple-600 outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl text-xs shadow-lg shadow-purple-600/30 transition mt-2"
          >
            {loading ? "جاري التحقق..." : isSignUp ? "إنشاء حساب متجر" : "تسجيل الدخول"}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-gray-800 pt-4">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setErrorMsg("");
            }}
            className="text-xs text-purple-400 hover:underline"
          >
            {isSignUp ? "لديك حساب بالفعل؟ سجل الدخول" : "ليس لديك حساب؟ أنشئ حساب متجر جديد"}
          </button>
        </div>
      </div>
    </div>
  );
}