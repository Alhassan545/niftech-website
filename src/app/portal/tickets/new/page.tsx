"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { supportTicketSchema, type SupportTicketFormData } from "@/lib/validations";
import { Send, Loader2 } from "lucide-react";

const ticketCategories = [
  "Security Incident",
  "Network Issue",
  "Account Access",
  "Billing / Invoice",
  "Service Request",
  "General Support",
];

export default function NewTicketPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SupportTicketFormData>({
    resolver: zodResolver(supportTicketSchema),
    defaultValues: { priority: "MEDIUM" },
  });

  async function onSubmit(data: SupportTicketFormData) {
    try {
      const res = await fetch("/api/portal/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        alert(body.error || "Failed to submit ticket. Please try again.");
        return;
      }
      router.push("/portal/tickets");
    } catch {
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">New Support Ticket</h1>
        <p className="text-sm text-gray-500 mt-1">Describe your issue and our team will respond promptly</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Subject *</label>
            <input {...register("subject")} className="input-field" placeholder="Brief description of your issue" />
            {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Category *</label>
              <select {...register("category")} className="input-field bg-white">
                <option value="">Select category</option>
                {ticketCategories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Priority</label>
              <select {...register("priority")} className="input-field bg-white">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Description *</label>
            <textarea
              {...register("description")}
              rows={6}
              className="input-field resize-none"
              placeholder="Provide details about your issue, including any error messages, affected systems, and steps to reproduce..."
            />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-6 h-11 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyber-500 to-blue-600 text-white hover:from-cyber-600 hover:to-blue-700 shadow-md transition-all disabled:opacity-60"
        >
          {isSubmitting ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
          ) : (
            <><Send className="w-4 h-4" /> Submit Ticket</>
          )}
        </button>
      </form>
    </div>
  );
}
