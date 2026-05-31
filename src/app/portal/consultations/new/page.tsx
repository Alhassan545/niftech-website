"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { consultationFormSchema, type ConsultationFormData } from "@/lib/validations";
import { useSession } from "next-auth/react";
import { Send, Loader2 } from "lucide-react";

const serviceTypes = [
  "Cybersecurity Assessment",
  "Penetration Testing",
  "Network Security",
  "Cloud Security",
  "Managed IT Services",
  "Incident Response",
  "Security Training",
  "General Consultation",
];

export default function NewConsultationPage() {
  const router = useRouter();
  const { data: session } = useSession();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationFormSchema),
    defaultValues: {
      name: session?.user?.name || "",
      email: session?.user?.email || "",
    },
  });

  async function onSubmit(data: ConsultationFormData) {
    try {
      await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      router.push("/portal/consultations");
    } catch {
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">Book Consultation</h1>
        <p className="text-sm text-gray-500 mt-1">Schedule a session with our cybersecurity experts</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Name *</label>
              <input {...register("name")} className="input-field" placeholder="Your name" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Email *</label>
              <input {...register("email")} type="email" className="input-field" placeholder="you@company.com" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Phone</label>
              <input {...register("phone")} className="input-field" placeholder="+232 76 XXX XXX" />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Company</label>
              <input {...register("company")} className="input-field" placeholder="Organization name" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Service Type *</label>
              <select {...register("serviceType")} className="input-field bg-white">
                <option value="">Select service</option>
                {serviceTypes.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.serviceType && <p className="text-xs text-red-500 mt-1">{errors.serviceType.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-900 mb-1.5">Preferred Date</label>
              <input {...register("preferredDate")} type="date" className="input-field" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-900 mb-1.5">Message *</label>
            <textarea
              {...register("message")}
              rows={4}
              className="input-field resize-none"
              placeholder="Briefly describe what you need help with..."
            />
            {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-6 h-11 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyber-500 to-blue-600 text-white hover:from-cyber-600 hover:to-blue-700 shadow-md transition-all disabled:opacity-60"
        >
          {isSubmitting ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Booking...</>
          ) : (
            <><Send className="w-4 h-4" /> Request Consultation</>
          )}
        </button>
      </form>
    </div>
  );
}
