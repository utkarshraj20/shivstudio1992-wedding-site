import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { bookingSchema } from "@/lib/validators";
import Booking from "@/models/Booking";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors
        },
        { status: 400 }
      );
    }

    await connectDB();

    const booking = await Booking.create({
      ...parsed.data,
      eventDate: new Date(parsed.data.eventDate)
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking request submitted successfully",
        bookingId: booking._id
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit booking right now"
      },
      { status: 500 }
    );
  }
}
