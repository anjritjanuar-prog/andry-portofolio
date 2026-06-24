import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { hasSupabaseWorksConfig, uploadSupabaseWorkImage } from "@/lib/supabase-works";

export const dynamic = "force-dynamic";

const imageExtensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const maxFileSize = 10 * 1024 * 1024;

function safeName(value: string) {
  return value
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.includes("multipart/form-data")) {
      return Response.json({ message: "Upload must use multipart/form-data." }, { status: 400 });
    }

    const formData = await request.formData();
    const files = formData.getAll("files").filter((file): file is File => file instanceof File);

    if (files.length === 0) {
      return Response.json({ message: "No image files uploaded." }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), "public", "project");

    if (!hasSupabaseWorksConfig()) {
      await mkdir(uploadDir, { recursive: true });
    }

    const paths = await Promise.all(
      files.map(async (file, index) => {
        const extension = imageExtensions[file.type];

        if (!extension) {
          throw new Error(`${file.name} is not a supported image.`);
        }

        if (file.size > maxFileSize) {
          throw new Error(`${file.name} is bigger than 10MB.`);
        }

        const baseName = safeName(file.name) || "work-image";
        const fileName = `${Date.now()}-${index + 1}-${baseName}${extension}`;

        if (hasSupabaseWorksConfig()) {
          return uploadSupabaseWorkImage(file, fileName);
        }

        const bytes = Buffer.from(await file.arrayBuffer());

        await writeFile(path.join(uploadDir, fileName), bytes);

        return `/project/${fileName}`;
      }),
    );

    return Response.json({ paths });
  } catch (error) {
    return Response.json(
      { message: error instanceof Error ? error.message : "Unable to upload images." },
      { status: 400 },
    );
  }
}
