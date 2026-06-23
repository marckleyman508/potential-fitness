"use client";

import { useState } from "react";
import { CalendarDays, CreditCard, LockKeyhole, Send, Upload } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { ButtonLink } from "./button-link";

type SubmitState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
    message: "",
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitState({
      status: "loading",
      message: "Sending your consultation request...",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your request.");
      }

      form.reset();
      setSubmitState({
        status: "success",
        message: result.message || "Your request was sent. Marc will follow up soon.",
      });
    } catch (error) {
      setSubmitState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your request. Please email Marc directly at marckleyman4@gmail.com.",
      });
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        className="rounded-lg border border-navy/10 bg-white p-6 shadow-[0_20px_70px_rgba(9,24,46,0.08)] md:p-8"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <label className="field-label">
            Name
            <input className="field-input" type="text" name="name" placeholder="Your name" required />
          </label>
          <label className="field-label">
            Email
            <input className="field-input" type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label className="field-label">
            Phone
            <input className="field-input" type="tel" name="phone" placeholder="Your phone number" />
          </label>
          <label className="field-label">
            Preferred service
            <select className="field-input" name="service" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Adaptive Personal Training</option>
              <option>Online Adaptive Coaching</option>
              <option>Recovery Strength Training</option>
              <option>Mobility & Flexibility Training</option>
              <option>Health & Body Composition Coaching</option>
              <option>Functional Fitness Training</option>
              <option>Chair-Based & Low-Impact Training</option>
              <option>Wellness Coaching</option>
            </select>
          </label>
          <label className="field-label md:col-span-2">
            What are your goals?
            <textarea
              className="field-input min-h-32"
              name="goals"
              placeholder="Recovery, strength, mobility, stamina, weight loss, independence, confidence..."
              required
            />
          </label>
          <label className="field-label md:col-span-2">
            Do you have any disabilities, injuries, diagnoses, or mobility needs we should know about?
            <textarea
              className="field-input min-h-32"
              name="adaptiveNeeds"
              placeholder="Share anything that helps us coach you safely and respectfully."
            />
          </label>
          <label className="field-label md:col-span-2">
            Upload files
            <span className="flex items-center gap-3 rounded-lg border border-dashed border-navy/20 bg-soft p-4 text-slate">
              <Upload className="shrink-0 text-gold" size={22} />
              <input
                className="w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
                type="file"
                name="files"
                multiple
              />
            </span>
            <span className="text-xs font-medium text-slate">
              Optional. Attach intake forms, videos, photos, or documents. Maximum 10 MB per file.
            </span>
          </label>
        </div>
        <button
          type="submit"
          disabled={submitState.status === "loading"}
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-65"
        >
          <Send size={17} />
          {submitState.status === "loading" ? "Sending..." : "Send Message"}
        </button>
        {submitState.message ? (
          <p
            className={`mt-4 rounded-md p-4 text-sm font-semibold leading-6 ${
              submitState.status === "success"
                ? "bg-green-50 text-green-800"
                : submitState.status === "error"
                  ? "bg-red-50 text-red-800"
                  : "bg-soft text-slate"
            }`}
            role="status"
          >
            {submitState.message}
          </p>
        ) : null}
      </form>

      <div className="grid gap-5">
        <div className="rounded-lg bg-navy p-7 text-white">
          <CalendarDays className="text-gold" size={28} />
          <h2 className="mt-4 text-2xl font-black">Book your free consultation</h2>
          <p className="mt-3 leading-7 text-silver">
            Calendar booking placeholder for Calendly, Cal.com, or a custom scheduling flow.
          </p>
          <ButtonLink href={siteConfig.bookingUrl} className="mt-6" target="_blank">
            Open Calendar
          </ButtonLink>
        </div>
        <div className="rounded-lg border border-navy/10 bg-white p-7">
          <CreditCard className="text-gold" size={28} />
          <h2 className="mt-4 text-2xl font-black text-navy">Stripe payment placeholder</h2>
          <p className="mt-3 leading-7 text-slate">
            Coaching packages can connect to Stripe Checkout with a secure API route when pricing is finalized.
          </p>
        </div>
        <div className="rounded-lg border border-navy/10 bg-white p-7">
          <LockKeyhole className="text-gold" size={28} />
          <h2 className="mt-4 text-2xl font-black text-navy">Client portal placeholder</h2>
          <p className="mt-3 leading-7 text-slate">
            Reserved for workout delivery, progress tracking, check-ins, and resources.
          </p>
        </div>
      </div>
    </div>
  );
}
