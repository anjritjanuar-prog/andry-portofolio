import { readFile } from "node:fs/promises";
import path from "node:path";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { hasSupabaseWorksConfig, saveSupabaseWorks } from "@/lib/supabase-works";
import { normalizeWorks } from "@/lib/works";

export const dynamic = "force-dynamic";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  if (!hasSupabaseWorksConfig()) {
    return Response.json({ message: "Supabase env is not configured." }, { status: 400 });
  }

  const worksPath = path.join(process.cwd(), "content", "works.json");
  const works = normalizeWorks(JSON.parse(await readFile(worksPath, "utf8")));

  await saveSupabaseWorks(works);

  return Response.json({ count: works.length, ok: true });
}
