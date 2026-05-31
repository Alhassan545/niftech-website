"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Shield, UserPlus, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";
import { registerSchema, type RegisterFormData } from "@/lib/validations";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterFormData) {
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) {
        setError(result.error || "Registration failed");
        return;
      }
      router.push("/auth/login?registered=true");
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg-hero relative overflow-hidden py-12">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative w-full max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy-600 to-cyber-600 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-navy-900">Create Account</h1>
            <p className="text-sm text-gray-500 mt-1">Register for the NIFTECH Client Portal</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 mb-6 rounded-xl bg-red-50 border border-red-100">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Full Name *</label>
              <input {...register("name")} className="input-field" placeholder="Your full name" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Email *</label>
              <input {...register("email")} type="email" className="input-field" placeholder="you@company.com" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Password *</label>
                <input {...register("password")} type="password" className="input-field" placeholder="••••••••" />
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-900 mb-1.5">Confirm *</label>
                <input {...register("confirmPassword")} type="password" className="input-field" placeholder="••••••••" />
                {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Company</label>
              <input {...register("company")} className="input-field" placeholder="Your organization (optional)" />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Phone</label>
              <input {...register("phone")} className="input-field" placeholder="+232 76 XXX XXX (optional)" />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyber-500 to-blue-600 text-white hover:from-cyber-600 hover:to-blue-700 shadow-md hover:shadow-lg transition-all disabled:opacity-60"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Creating account...</>
              ) : (
                <><UserPlus className="w-4 h-4" /> Create Account</>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link href="/auth/login" className="font-semibold text-cyber-600 hover:text-cyber-700">
                Sign In
              </Link>
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="space-y-2">
              <p className="text-xs text-gray-400 text-center font-medium">Portal access includes:</p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
                {["Support tickets", "Consultation booking", "Project tracking"].map((f) => (
                  <span key={f} className="flex items-center gap-1 text-xs text-gray-400">
                    <CheckCircle2 className="w-3 h-3 text-green-400" />{f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
