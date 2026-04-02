import mongoose, { Model, Schema, models } from "mongoose";
import { PORTFOLIO_CATEGORIES, type PortfolioCategory } from "@/lib/constants";

export interface PortfolioDocument {
  title: string;
  url: string;
  thumbnail: string;
  publicId?: string;
  category: PortfolioCategory;
  type: "image" | "video";
  createdAt: Date;
}

const PortfolioSchema = new Schema<PortfolioDocument>(
  {
    title: { type: String, required: true, trim: true },
    url: { type: String, required: true },
    thumbnail: { type: String, required: true },
    publicId: { type: String },
    category: {
      type: String,
      enum: PORTFOLIO_CATEGORIES,
      required: true
    },
    type: {
      type: String,
      enum: ["image", "video"],
      required: true
    }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const Portfolio =
  (models.Portfolio as Model<PortfolioDocument>) ||
  mongoose.model<PortfolioDocument>("Portfolio", PortfolioSchema);

export default Portfolio;
