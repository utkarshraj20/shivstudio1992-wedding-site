import { z } from "zod";
import { PORTFOLIO_CATEGORIES } from "@/lib/constants";

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  phone: z
    .string()
    .trim()
    .min(8, "Phone number is required")
    .regex(/^[0-9+\-\s()]+$/, "Enter a valid phone number"),
  email: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((value) => !value || z.string().email().safeParse(value).success, {
      message: "Enter a valid email address"
    }),
  eventType: z.string().trim().min(2, "Please select an event type"),
  eventDate: z.string().trim().min(1, "Event date is required"),
  location: z.string().trim().min(2, "Location is required"),
  message: z.string().trim().optional().or(z.literal(""))
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  phone: z
    .string()
    .trim()
    .min(8, "Phone number is required")
    .regex(/^[0-9+\-\s()]+$/, "Enter a valid phone number"),
  message: z.string().trim().min(10, "Please share a short message")
});

export const portfolioUploadSchema = z.object({
  title: z.string().trim().min(2, "Title is required"),
  category: z.enum(PORTFOLIO_CATEGORIES),
  type: z.enum(["image", "video"])
});
