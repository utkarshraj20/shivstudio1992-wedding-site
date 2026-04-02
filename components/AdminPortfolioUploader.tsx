"use client";

import Image from "next/image";
import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioItem
} from "@/lib/constants";

const initialForm = {
  title: "",
  category: "Wedding" as PortfolioCategory,
  type: "image" as "image" | "video",
  adminSecret: ""
};

export default function AdminPortfolioUploader() {
  const [formData, setFormData] = useState(initialForm);
  const [file, setFile] = useState<File | null>(null);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchLatestPortfolio = async () => {
    const response = await fetch("/api/portfolio?limit=6", {
      cache: "no-store"
    });
    const data = await response.json();
    if (data.success) {
      setItems(data.items);
    }
  };

  useEffect(() => {
    fetchLatestPortfolio().catch(() => {
      setItems([]);
    });
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!file) {
      setStatus("Please select an image or video file first.");
      return;
    }

    setIsSubmitting(true);
    setStatus("");

    try {
      const payload = new FormData();
      payload.append("title", formData.title);
      payload.append("category", formData.category);
      payload.append("type", formData.type);
      payload.append("file", file);

      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: {
          "x-admin-secret": formData.adminSecret
        },
        body: payload
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Upload failed");
      }

      setStatus("Portfolio item uploaded successfully.");
      setFormData((current) => ({
        ...initialForm,
        adminSecret: current.adminSecret
      }));
      setFile(null);
      await fetchLatestPortfolio();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to upload portfolio item right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleDelete = async (id: string) => {
    if (!formData.adminSecret) {
      setStatus("Please enter ADMIN_SECRET before deleting an item.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this portfolio item?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setStatus("");
      const response = await fetch(`/api/portfolio?id=${id}`, {
        method: "DELETE",
        headers: {
          "x-admin-secret": formData.adminSecret
        }
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Delete failed");
      }

      setStatus("Portfolio item deleted successfully.");
      await fetchLatestPortfolio();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to delete portfolio item."
      );
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <form
        onSubmit={handleSubmit}
        className="glass-card rounded-[2rem] p-8 shadow-glow"
      >
        <div className="space-y-6">
          <AdminField
            label="Admin Secret"
            name="adminSecret"
            type="password"
            value={formData.adminSecret}
            onChange={handleInputChange}
            placeholder="Enter ADMIN_SECRET"
          />
          <AdminField
            label="Work Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g. Haldi ceremony highlights"
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="mt-3 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none focus:border-accent"
              >
                {PORTFOLIO_CATEGORIES.map((category) => (
                  <option
                    key={category}
                    value={category}
                    className="bg-slate-900"
                  >
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Media Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="mt-3 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none focus:border-accent"
              >
                <option value="image" className="bg-slate-900">
                  Image
                </option>
                <option value="video" className="bg-slate-900">
                  Video
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Upload File
            </label>
            <input
              type="file"
              accept={formData.type === "image" ? "image/*" : "video/*"}
              onChange={(event) => setFile(event.target.files?.[0] || null)}
              className="mt-3 w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-5 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-[0.2em] file:text-slate-950"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-accent px-10 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-white disabled:opacity-70"
          >
            {isSubmitting ? "Uploading..." : "Upload Portfolio Work"}
          </button>

          {status ? (
            <p className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-slate-200">
              {status}
            </p>
          ) : null}
        </div>
      </form>

      <div className="glass-card rounded-[2rem] p-8 shadow-glow">
        <p className="text-sm uppercase tracking-[0.3em] text-accent">
          Latest Portfolio
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5"
            >
              <div className="relative h-56">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(min-width: 640px) 25vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.25em] text-accent">
                  {item.category} / {item.type}
                </p>
                <h2 className="mt-2 font-serif text-2xl text-white">
                  {item.title}
                </h2>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="mt-4 rounded-full border border-rose-400/30 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-rose-200 transition hover:bg-rose-400 hover:text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {!items.length ? (
            <p className="text-sm text-slate-400">
              Uploaded work will appear here after the first successful upload.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

type AdminFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
};

function AdminField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text"
}: AdminFieldProps) {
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
    </div>
  );
}
