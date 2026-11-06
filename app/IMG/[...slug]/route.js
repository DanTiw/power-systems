import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MIME_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".gif": "image/gif"
};

export async function GET(request, { params }) {
  const { slug } = await params;
  const filename = Array.isArray(slug) ? slug.join("/") : slug;
  const safeFilename = path.basename(filename);
  const filePath = path.join(process.cwd(), "IMG", safeFilename);

  try {
    const stat = await fs.stat(filePath);
    const ifModifiedSince = request.headers.get("if-modified-since");
    const lastModified = stat.mtime.toUTCString();

    if (ifModifiedSince === lastModified) {
      return new NextResponse(null, { status: 304 });
    }

    const data = await fs.readFile(filePath);
    const ext = path.extname(safeFilename).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    const headers = {
      "Content-Type": contentType,
      "Content-Length": String(data.byteLength),
      "Last-Modified": lastModified,
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff"
    };

    if (safeFilename.startsWith("CERT_")) {
      headers["X-Robots-Tag"] = "noindex, nofollow, noarchive";
    }

    return new NextResponse(data, {
      status: 200,
      headers
    });
  } catch {
    return new NextResponse("Image not found", { status: 404 });
  }
}
