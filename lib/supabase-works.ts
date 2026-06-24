import type { WorkProject } from "@/lib/works";

type SupabaseWorkRow = {
  id: string;
  number: string | null;
  title: string;
  client: string | null;
  roles: string[] | null;
  year: string | null;
  image: string | null;
  gallery: string[] | null;
  summary: string | null;
  sort_order: number | null;
};

const worksTable = "works";
const defaultBucket = "works";

export function hasSupabaseWorksConfig() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Supabase env is missing.");
  }

  return {
    bucket: process.env.SUPABASE_STORAGE_BUCKET || defaultBucket,
    key,
    url,
  };
}

async function supabaseFetch(path: string, init?: RequestInit) {
  const { key, url } = getSupabaseConfig();
  const response = await fetch(`${url}${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || `Supabase request failed with status ${response.status}.`);
  }

  return response;
}

function toProject(row: SupabaseWorkRow): WorkProject {
  return {
    id: row.id,
    number: row.number ?? "",
    title: row.title,
    client: row.client ?? "",
    roles: row.roles ?? [],
    year: row.year ?? "",
    image: row.image ?? "",
    gallery: row.gallery ?? [],
    summary: row.summary ?? "",
  };
}

function toRow(project: WorkProject, index: number): SupabaseWorkRow {
  return {
    id: project.id,
    number: project.number,
    title: project.title,
    client: project.client,
    roles: project.roles,
    year: project.year,
    image: project.image,
    gallery: project.gallery,
    summary: project.summary,
    sort_order: index,
  };
}

export async function getSupabaseWorks(): Promise<WorkProject[]> {
  const response = await supabaseFetch(
    `/rest/v1/${worksTable}?select=*&order=sort_order.asc&order=number.asc`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );
  const rows = (await response.json()) as SupabaseWorkRow[];

  return rows.map(toProject);
}

export async function saveSupabaseWorks(projects: WorkProject[]) {
  await supabaseFetch(`/rest/v1/${worksTable}?id=not.is.null`, {
    method: "DELETE",
    headers: {
      Prefer: "return=minimal",
    },
  });

  if (projects.length === 0) {
    return;
  }

  await supabaseFetch(`/rest/v1/${worksTable}`, {
    method: "POST",
    body: JSON.stringify(projects.map(toRow)),
    headers: {
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
  });
}

export async function uploadSupabaseWorkImage(file: File, fileName: string) {
  const { bucket, url } = getSupabaseConfig();
  const objectPath = `project/${fileName}`;

  await supabaseFetch(`/storage/v1/object/${bucket}/${objectPath}`, {
    method: "POST",
    body: Buffer.from(await file.arrayBuffer()),
    headers: {
      "Content-Type": file.type,
      "x-upsert": "true",
    },
  });

  return `${url}/storage/v1/object/public/${bucket}/${objectPath}`;
}
