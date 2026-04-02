import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { PORTFOLIO_CATEGORIES } from "@/lib/constants";
import { connectDB } from "@/lib/db";
import { portfolioUploadSchema } from "@/lib/validators";
import Portfolio from "@/models/Portfolio";

export const runtime = "nodejs";

async function uploadToCloudinary(file: File, type: "image" | "video") {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Cloudinary environment variables are missing");
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString("base64");
  const dataUri = `data:${file.type};base64,${base64}`;

  return cloudinary.uploader.upload(dataUri, {
    folder: "shiv-studio-1992",
    resource_type: type
  });
}

function isAuthorized(request: Request) {
  const adminSecret = request.headers.get("x-admin-secret");
  return Boolean(
    process.env.ADMIN_SECRET && adminSecret === process.env.ADMIN_SECRET
  );
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Unexpected server error";
}

function extractCloudinaryPublicId(url: string) {
  const uploadIndex = url.indexOf("/upload/");
  if (uploadIndex === -1) {
    return "";
  }

  const pathAfterUpload = url.slice(uploadIndex + 8).replace(/^v\d+\//, "");
  return pathAfterUpload.replace(/\.[^/.]+$/, "");
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const limit = Number(searchParams.get("limit") || "0");

  if (category && !PORTFOLIO_CATEGORIES.includes(category as never)) {
    return NextResponse.json(
      { success: false, message: "Invalid category" },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const query = category ? { category } : {};
    const portfolioQuery = Portfolio.find(query).sort({ createdAt: -1 });
    const items =
      limit > 0 ? await portfolioQuery.limit(limit) : await portfolioQuery;

    return NextResponse.json({
      success: true,
      items
    });
  } catch (error) {
    console.error("Portfolio GET API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: `Unable to load portfolio items: ${getErrorMessage(error)}`,
        items: []
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const payload = {
      title: String(formData.get("title") || ""),
      category: String(formData.get("category") || ""),
      type: String(formData.get("type") || "")
    };

    const parsed = portfolioUploadSchema.safeParse(payload);

    if (!parsed.success || !(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid title, category, type, and media file"
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Upload media first so MongoDB only stores trusted Cloudinary URLs.
    const upload = await uploadToCloudinary(file, parsed.data.type);
    const portfolioItem = await Portfolio.create({
      title: parsed.data.title,
      category: parsed.data.category,
      type: parsed.data.type,
      url: upload.secure_url,
      publicId: upload.public_id,
      thumbnail:
        parsed.data.type === "image"
          ? upload.secure_url
          : upload.secure_url.replace(/\.[^/.]+$/, ".jpg")
    });

    return NextResponse.json(
      {
        success: true,
        message: "Portfolio item uploaded successfully",
        item: portfolioItem
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Portfolio POST API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: `Unable to upload portfolio item: ${getErrorMessage(error)}`
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!isAuthorized(request)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Portfolio item id is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const item = await Portfolio.findById(id);

    if (!item) {
      return NextResponse.json(
        { success: false, message: "Portfolio item not found" },
        { status: 404 }
      );
    }

    const publicId = item.publicId || extractCloudinaryPublicId(item.url);

    if (publicId) {
      await cloudinary.uploader.destroy(publicId, {
        resource_type: item.type
      });
    }

    await Portfolio.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Portfolio item deleted successfully"
    });
  } catch (error) {
    console.error("Portfolio DELETE API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: `Unable to delete portfolio item: ${getErrorMessage(error)}`
      },
      { status: 500 }
    );
  }
}
