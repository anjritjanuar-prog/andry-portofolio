import { getWorks, normalizeWorks, saveWorks } from "@/lib/works";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const works = await getWorks();
  return Response.json({ works });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { works?: unknown };
    const works = normalizeWorks(body.works);

    await saveWorks(works);

    return Response.json({ works });
  } catch (error) {
    return Response.json(
      { message: error instanceof Error ? error.message : "Unable to save works." },
      { status: 400 },
    );
  }
}
