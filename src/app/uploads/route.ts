import { writeFile, mkdir } from "fs/promises";
import path from "path";
import sharp from "sharp";
import type { NextRequest } from "next/server";

// Upload directories
const CLUB_SHIELDS_DIR = path.join(process.cwd(), "public", "uploads", "club_shields");
const TROPHIES_DIR = path.join(process.cwd(), "public", "uploads", "trophies");

interface UploadResult {
  success: boolean;
  filePath: string;
  relativePath: string;
  url: string;
  error?: string;
}

/**
 * Upload and optimize a club shield or trophy image
 */
export async function POST(
  request: NextRequest
) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const type = formData.get("type") as string | null; // "club_shield" or "trophy"

    if (!file) {
      return new Response(
        JSON.stringify({ success: false, error: "No file provided" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (!type || (type !== "club_shield" && type !== "trophy")) {
      return new Response(
        JSON.stringify({ success: false, error: "Invalid type. Use 'club_shield' or 'trophy'" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Convert File to ArrayBuffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate a unique filename
    const ext = file.name.split(".").pop() || "png";
    const fileName = `${Date.now()}-${Math.round(Math.random() * 1E9)}.${ext}`;

    // Ensure target directory exists
    const targetDir = type === "club_shield" ? CLUB_SHIELDS_DIR : TROPHIES_DIR;
    await mkdir(targetDir, { recursive: true });

    // Optimize image with sharp based on type
    let optimizedBuffer: Buffer;

    if (type === "club_shield") {
      // Club shields: square thumbnail, WebP format
      optimizedBuffer = await sharp(buffer)
        .resize(200, 200, { fit: "cover" })
        .webp({ quality: 80 })
        .toBuffer();
    } else {
      // Trophies: landscape orientation, AVIF format
      optimizedBuffer = await sharp(buffer)
        .resize(400, 250)
        .avif({ quality: 70 })
        .toBuffer();
    }

    // Write optimized file to disk
    const targetPath = path.join(targetDir, fileName);
    await writeFile(targetPath, optimizedBuffer);

    // Return relative path for database storage and URL
    const relativePath = `/uploads/${type === "club_shield" ? "club_shields" : "trophies"}/${fileName}`;
    const url = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}${relativePath}`;

    return new Response(JSON.stringify({
      success: true,
      filePath: relativePath,
      relativePath,
      url
    }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error uploading image:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to upload image" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}