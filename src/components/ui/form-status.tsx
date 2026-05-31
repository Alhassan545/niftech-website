"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export type FormState = "idle" | "loading" | "success" | "error";

interface FormStatusProps {
  state: FormState;
  successMessage?: string;
  errorMessage?: string;
}

export function FormStatus({
  state,
  successMessage = "Your message has been sent successfully. We'll get back to you within 24 hours.",
  errorMessage = "Something went wrong. Please try again or contact us directly.",
}: FormStatusProps) {
  if (state === "idle") return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state}
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.3 }}
        className="w-full"
      >
        {state === "loading" && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-100">
            <Loader2 className="w-5 h-5 text-blue-500 animate-spin shrink-0" />
            <p className="text-sm text-blue-700">Submitting your request...</p>
          </div>
        )}
        {state === "success" && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
            <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            <p className="text-sm text-green-700">{successMessage}</p>
          </div>
        )}
        {state === "error" && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{errorMessage}</p>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export function SubmitButton({
  state,
  children,
  className = "",
}: {
  state: FormState;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={state === "loading" || state === "success"}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 h-12 px-8 bg-gradient-to-r from-cyber-500 to-blue-600 text-white hover:from-cyber-600 hover:to-blue-700 shadow-md hover:shadow-lg hover:shadow-cyber-500/25 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {state === "loading" ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Sending...
        </>
      ) : (
        children
      )}
    </button>
  );
}
