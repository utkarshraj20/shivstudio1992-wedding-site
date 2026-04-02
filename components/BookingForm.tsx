"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { bookingSchema } from "@/lib/validators";

const eventTypes = [
  "Wedding",
  "Pre-wedding",
  "Engagement",
  "Cinematic Film",
  "Other"
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  eventType: "Wedding",
  eventDate: "",
  location: "",
  message: ""
};

export default function BookingForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");

    const parsed = bookingSchema.safeParse(formData);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors(
        Object.fromEntries(
          Object.entries(fieldErrors).map(([key, value]) => [
            key,
            value?.[0] || ""
          ])
        )
      );
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data)
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to submit booking");
      }

      setStatus(
        "Thank you! Your availability request has been received. Our team will contact you shortly."
      );
      setFormData(initialForm);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card grid gap-6 rounded-[2rem] p-8 shadow-glow md:grid-cols-2 md:p-10"
    >
      <Field
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Your full name"
      />
      <Field
        label="Phone"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        error={errors.phone}
        placeholder="+91 98765 43210"
      />
      <Field
        label="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="you@example.com"
        type="email"
      />

      <div>
        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
          Event Type
        </label>
        <select
          name="eventType"
          value={formData.eventType}
          onChange={handleChange}
          className="mt-3 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-accent"
        >
          {eventTypes.map((eventType) => (
            <option key={eventType} value={eventType} className="bg-slate-900">
              {eventType}
            </option>
          ))}
        </select>
      </div>

      <Field
        label="Event Date"
        name="eventDate"
        value={formData.eventDate}
        onChange={handleChange}
        error={errors.eventDate}
        type="date"
      />
      <Field
        label="Location"
        name="location"
        value={formData.location}
        onChange={handleChange}
        error={errors.location}
        placeholder="City / Venue"
      />

      <div className="md:col-span-2">
        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
          Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          placeholder="Tell us about rituals, guest size, shoot style, and required deliverables."
          className="mt-3 w-full rounded-[2rem] border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
        />
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-accent px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Submitting..." : "Check Availability"}
        </button>
        {status ? (
          <p className="mt-5 rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-slate-200">
            {status}
          </p>
        ) : null}
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  type?: string;
};

function Field({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = "text"
}: FieldProps) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-3 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
      />
      {error ? <p className="mt-2 text-sm text-rose-300">{error}</p> : null}
    </div>
  );
}
