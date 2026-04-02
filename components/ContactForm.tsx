"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { CONTACT_DETAILS } from "@/lib/constants";
import { contactSchema } from "@/lib/validators";

const initialForm = {
  name: "",
  phone: "",
  message: ""
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(formData);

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
    const subject = encodeURIComponent(
      `New enquiry from ${parsed.data.name} - ${parsed.data.phone}`
    );
    const body = encodeURIComponent(parsed.data.message);
    window.location.href = `mailto:${CONTACT_DETAILS.email}?subject=${subject}&body=${body}`;
    setStatus("Your email composer has been opened. You can also WhatsApp us for faster replies.");
    setFormData(initialForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card rounded-[2rem] p-8 shadow-glow md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Name
          </label>
          <input
            name="name"
            value={formData.name}
            onChange={(event) =>
              setFormData((current) => ({ ...current, name: event.target.value }))
            }
            placeholder="Your name"
            className="mt-3 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
          />
          {errors.name ? (
            <p className="mt-2 text-sm text-rose-300">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Phone
          </label>
          <input
            name="phone"
            value={formData.phone}
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                phone: event.target.value
              }))
            }
            placeholder="+91 98765 43210"
            className="mt-3 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
          />
          {errors.phone ? (
            <p className="mt-2 text-sm text-rose-300">{errors.phone}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
          Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={(event) =>
            setFormData((current) => ({
              ...current,
              message: event.target.value
            }))
          }
          rows={8}
          placeholder="Share your event details and preferred shoot style."
          className="mt-3 w-full rounded-[2rem] border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-accent"
        />
        {errors.message ? (
          <p className="mt-2 text-sm text-rose-300">{errors.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        className="mt-8 w-full rounded-full bg-accent px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-white"
      >
        Send Message
      </button>

      {status ? (
        <p className="mt-5 rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-slate-200">
          {status}
        </p>
      ) : null}
    </form>
  );
}
