import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getSupabaseWorks, hasSupabaseWorksConfig, saveSupabaseWorks } from "@/lib/supabase-works";

export type WorkProject = {
  id: string;
  number: string;
  title: string;
  client: string;
  roles: string[];
  year: string;
  image: string;
  gallery: string[];
  summary: string;
};

const worksPath = path.join(process.cwd(), "content", "works.json");

export async function getWorks(): Promise<WorkProject[]> {
  if (hasSupabaseWorksConfig()) {
    return getSupabaseWorks();
  }

  const raw = await readFile(worksPath, "utf8");
  return JSON.parse(raw) as WorkProject[];
}

export async function getWorkById(id: string) {
  const works = await getWorks();
  return works.find((project) => project.id === id);
}

export async function saveWorks(projects: WorkProject[]) {
  if (hasSupabaseWorksConfig()) {
    await saveSupabaseWorks(projects);
    return;
  }

  await writeFile(worksPath, `${JSON.stringify(projects, null, 2)}\n`, "utf8");
}

export function normalizeWorks(input: unknown): WorkProject[] {
  if (!Array.isArray(input)) {
    throw new Error("Works payload must be an array.");
  }

  return input.map((item, index) => {
    const project = item as Partial<WorkProject>;
    const title = String(project.title ?? "").trim();

    if (!title) {
      throw new Error(`Project ${index + 1} needs a title.`);
    }

    return {
      id: String(project.id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-")).trim(),
      number: String(project.number ?? `${index + 1}`.padStart(2, "0")).trim(),
      title,
      client: String(project.client ?? "").trim(),
      roles: Array.isArray(project.roles)
        ? project.roles.map((role) => String(role).trim()).filter(Boolean)
        : [],
      year: String(project.year ?? "").trim(),
      image: String(project.image ?? "").trim(),
      gallery: Array.isArray(project.gallery)
        ? project.gallery.map((image) => String(image).trim()).filter(Boolean)
        : [],
      summary: String(project.summary ?? "").trim(),
    };
  });
}
