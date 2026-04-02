import mongoose, { Model, Schema, models } from "mongoose";

export interface BookingDocument {
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: Date;
  location: string;
  message?: string;
  createdAt: Date;
}

const BookingSchema = new Schema<BookingDocument>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    eventType: { type: String, required: true, trim: true },
    eventDate: { type: Date, required: true },
    location: { type: String, required: true, trim: true },
    message: { type: String, trim: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const Booking =
  (models.Booking as Model<BookingDocument>) ||
  mongoose.model<BookingDocument>("Booking", BookingSchema);

export default Booking;
