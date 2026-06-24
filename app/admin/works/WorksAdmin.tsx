"use client";

import Image from "next/image";
import type { ChangeEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import type { WorkProject } from "@/lib/works";

const emptyProject: WorkProject = {
  id: "",
  number: "",
  title: "",
  client: "",
  roles: [],
  year: "",
  image: "",
  gallery: [],
  summary: "",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renumber(projects: WorkProject[]) {
  return projects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0"),
  }));
}

function cleanList(values: string[]) {
  return values.map((value) => value.trim()).filter(Boolean);
}

export default function WorksAdmin() {
  const [projects, setProjects] = useState<WorkProject[]>([]);
  const [activeId, setActiveId] = useState("");
  const [status, setStatus] = useState("Loading works...");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const activeProject = useMemo(
    () => projects.find((project) => project.id === activeId) ?? projects[0] ?? emptyProject,
    [activeId, projects],
  );

  const activeIndex = projects.findIndex((project) => project.id === activeProject.id);
  const liveUrl = activeProject.id ? `/works/${activeProject.id}` : "/works";

  useEffect(() => {
    async function loadWorks() {
      const response = await fetch("/api/admin/works", { cache: "no-store" });
      if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
      }

      const data = (await response.json()) as { works: WorkProject[] };

      setProjects(data.works);
      setActiveId(data.works[0]?.id ?? "");
      setStatus("Ready");
    }

    loadWorks().catch((error) => {
      setStatus(error instanceof Error ? error.message : "Failed to load works.");
    });
  }, []);

  const updateActive = (patch: Partial<WorkProject>) => {
    setProjects((current) =>
      current.map((project) => (project.id === activeProject.id ? { ...project, ...patch } : project)),
    );
  };

  const updateActiveId = (value: string) => {
    const nextId = slugify(value);

    setProjects((current) =>
      current.map((project) => (project.id === activeProject.id ? { ...project, id: nextId } : project)),
    );
    setActiveId(nextId);
  };

  const addProject = () => {
    const nextNumber = String(projects.length + 1).padStart(2, "0");
    const id = `new-project-${Date.now()}`;
    const project: WorkProject = {
      ...emptyProject,
      id,
      number: nextNumber,
      title: "New Project",
      roles: ["Visual Design"],
      year: "2026",
      image: "/project/project-1.png",
      gallery: ["/project/project-1.png"],
    };

    setProjects((current) => [...current, project]);
    setActiveId(id);
    setStatus("New project drafted");
  };

  const deleteActive = () => {
    const nextProjects = renumber(projects.filter((project) => project.id !== activeProject.id));

    setProjects(nextProjects);
    setActiveId(nextProjects[0]?.id ?? "");
    setStatus("Project removed. Save to commit.");
  };

  const duplicateActive = () => {
    const nextId = `${activeProject.id || slugify(activeProject.title) || "project"}-${Date.now()}`;
    const copy: WorkProject = {
      ...activeProject,
      id: nextId,
      number: String(projects.length + 1).padStart(2, "0"),
      title: `${activeProject.title || "Project"} Copy`,
    };

    setProjects((current) => [...current, copy]);
    setActiveId(nextId);
    setStatus("Project duplicated. Save to commit.");
  };

  const moveActive = (direction: -1 | 1) => {
    const nextIndex = activeIndex + direction;

    if (activeIndex < 0 || nextIndex < 0 || nextIndex >= projects.length) {
      return;
    }

    const nextProjects = [...projects];
    const [project] = nextProjects.splice(activeIndex, 1);
    nextProjects.splice(nextIndex, 0, project);
    setProjects(renumber(nextProjects));
    setStatus("Project order changed. Save to commit.");
  };

  const updateGallery = (gallery: string[]) => {
    updateActive({ gallery: cleanList(gallery) });
  };

  const removeGalleryImage = (imageIndex: number) => {
    const nextGallery = (activeProject.gallery ?? []).filter((_, index) => index !== imageIndex);
    updateActive({
      gallery: nextGallery,
      image: activeProject.image === activeProject.gallery?.[imageIndex] ? nextGallery[0] || "" : activeProject.image,
    });
    setStatus("Gallery frame removed. Save to commit.");
  };

  const moveGalleryImage = (imageIndex: number, direction: -1 | 1) => {
    const nextIndex = imageIndex + direction;
    const nextGallery = [...(activeProject.gallery ?? [])];

    if (nextIndex < 0 || nextIndex >= nextGallery.length) {
      return;
    }

    const [image] = nextGallery.splice(imageIndex, 1);
    nextGallery.splice(nextIndex, 0, image);
    updateGallery(nextGallery);
    setStatus("Gallery order changed. Save to commit.");
  };

  const saveProjects = async () => {
    setIsSaving(true);
    setStatus("Saving...");

    const normalized = renumber(
      projects.map((project) => ({
        ...project,
        id: project.id || slugify(project.title) || `project-${Date.now()}`,
        roles: cleanList(project.roles),
        gallery: cleanList(project.gallery ?? []),
      })),
    );

    const response = await fetch("/api/admin/works", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ works: normalized }),
    });

    const data = (await response.json()) as { works?: WorkProject[]; message?: string };

    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    if (!response.ok || !data.works) {
      setIsSaving(false);
      setStatus(data.message ?? "Failed to save.");
      return;
    }

    setProjects(data.works);
    setActiveId(data.works.find((project) => project.id === activeProject.id)?.id ?? data.works[0]?.id ?? "");
    setIsSaving(false);
    setStatus("Saved. Refresh /works to see it live.");
  };

  const uploadGalleryImages = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0) {
      return;
    }

    setIsUploading(true);
    setStatus("Uploading images...");

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    const response = await fetch("/api/admin/uploads", {
      method: "POST",
      body: formData,
    });

    const data = (await response.json()) as { paths?: string[]; message?: string };

    if (response.status === 401) {
      window.location.href = "/admin/login";
      return;
    }

    if (!response.ok || !data.paths) {
      setIsUploading(false);
      setStatus(data.message ?? "Upload failed.");
      event.target.value = "";
      return;
    }

    updateActive({
      image: activeProject.image || data.paths[0] || "",
      gallery: [...(activeProject.gallery ?? []), ...data.paths],
    });
    setIsUploading(false);
    setStatus("Images uploaded. Save all to commit.");
    event.target.value = "";
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
      <aside className="border-t border-black pt-3">
        <div className="flex items-center justify-between font-mono text-xs uppercase">
          <span>Projects</span>
          <span>{status}</span>
        </div>

        <div className="mt-6 border-t border-black">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveId(project.id)}
              className={`grid w-full grid-cols-[3rem_1fr] gap-3 border-b border-black py-4 text-left transition-colors ${
                activeProject.id === project.id ? "bg-black px-3 text-white" : "hover:bg-black/10"
              }`}
            >
              <span className="font-mono text-xs">[{project.number}]</span>
              <span>
                <span className="block font-textan text-4xl uppercase leading-[0.8]">
                  {project.title || "Untitled"}
                </span>
                <span className="mt-2 block font-mono text-[10px] uppercase opacity-70">
                  {project.year || "No year"} / {project.client || "No client"}
                </span>
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={addProject}
          className="mt-5 w-full border border-black px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-black hover:text-white"
        >
          Add project
        </button>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => moveActive(-1)}
            disabled={activeIndex <= 0}
            className="border border-black px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-black hover:text-white disabled:opacity-30"
          >
            Move up
          </button>
          <button
            type="button"
            onClick={() => moveActive(1)}
            disabled={activeIndex < 0 || activeIndex >= projects.length - 1}
            className="border border-black px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-black hover:text-white disabled:opacity-30"
          >
            Move down
          </button>
        </div>
      </aside>

      <section className="border-t border-black pt-3">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase">
          <span>Edit project</span>
          <div className="flex flex-wrap gap-2">
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="border border-black px-3 py-2 transition-colors hover:bg-black hover:text-white"
            >
              View live
            </a>
            <button
              type="button"
              onClick={logout}
              className="border border-black px-3 py-2 transition-colors hover:bg-[#ff4f1f]"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_20rem]">
          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-[1fr_16rem]">
              <label className="grid gap-2 font-mono text-[10px] uppercase">
                Title
                <input
                  value={activeProject.title}
                  onChange={(event) => updateActive({ title: event.target.value })}
                  className="border border-black bg-transparent px-3 py-3 text-base font-bold normal-case"
                />
              </label>
              <label className="grid gap-2 font-mono text-[10px] uppercase">
                Slug / URL
                <input
                  value={activeProject.id}
                  onChange={(event) => updateActiveId(event.target.value)}
                  placeholder="project-slug"
                  className="border border-black bg-transparent px-3 py-3 text-base font-bold normal-case"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 font-mono text-[10px] uppercase">
                Client
                <input
                  value={activeProject.client}
                  onChange={(event) => updateActive({ client: event.target.value })}
                  className="border border-black bg-transparent px-3 py-3 text-base font-bold normal-case"
                />
              </label>
              <label className="grid gap-2 font-mono text-[10px] uppercase">
                Year
                <input
                  value={activeProject.year}
                  onChange={(event) => updateActive({ year: event.target.value })}
                  className="border border-black bg-transparent px-3 py-3 text-base font-bold normal-case"
                />
              </label>
            </div>

            <label className="grid gap-2 font-mono text-[10px] uppercase">
              Roles, separated by comma
              <input
                value={activeProject.roles.join(", ")}
                onChange={(event) =>
                  updateActive({ roles: event.target.value.split(",").map((role) => role.trim()) })
                }
                className="border border-black bg-transparent px-3 py-3 text-base font-bold normal-case"
              />
            </label>

            <label className="grid gap-2 font-mono text-[10px] uppercase">
              Image path
              <input
                value={activeProject.image}
                onChange={(event) => updateActive({ image: event.target.value })}
                placeholder="/project/project-1.png"
                className="border border-black bg-transparent px-3 py-3 text-base font-bold normal-case"
              />
            </label>

            <label className="grid gap-2 font-mono text-[10px] uppercase">
              Gallery images, one path per line
              <textarea
                value={(activeProject.gallery ?? []).join("\n")}
                onChange={(event) =>
                  updateActive({
                    gallery: event.target.value
                      .split("\n")
                      .map((image) => image.trim()),
                  })
                }
                rows={6}
                placeholder="/project/project-1.png"
                className="resize-none border border-black bg-transparent px-3 py-3 text-base font-bold normal-case leading-tight"
              />
            </label>

            <label className="grid gap-2 border border-black p-3 font-mono text-[10px] uppercase">
              Upload gallery images
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                multiple
                onChange={uploadGalleryImages}
                disabled={isUploading}
                className="text-xs normal-case file:mr-4 file:border-0 file:bg-black file:px-4 file:py-2 file:font-mono file:text-[10px] file:uppercase file:text-white disabled:opacity-40"
              />
              <span>{isUploading ? "Uploading..." : "PNG / JPG / WEBP / GIF"}</span>
            </label>

            <label className="grid gap-2 font-mono text-[10px] uppercase">
              Summary
              <textarea
                value={activeProject.summary}
                onChange={(event) => updateActive({ summary: event.target.value })}
                rows={6}
                className="resize-none border border-black bg-transparent px-3 py-3 text-base font-bold normal-case leading-tight"
              />
            </label>
          </div>

          <div>
            <div className="mb-3 border border-black p-3 font-mono text-[10px] uppercase">
              <p>Live URL</p>
              <p className="mt-2 break-all text-sm normal-case">{liveUrl}</p>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden bg-black">
              {activeProject.image ? (
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} preview`}
                  fill
                  sizes="(max-width: 1279px) 100vw, 20rem"
                  className="object-cover"
                />
              ) : (
                <div className="grid h-full place-items-center font-mono text-xs uppercase text-white">
                  No image
                </div>
              )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {(activeProject.gallery ?? []).map((image, index) => (
                <div key={`${image}-${index}`} className="border border-black/30 bg-[#f3f0e8] p-1">
                  <button
                    type="button"
                    onClick={() => updateActive({ image })}
                    className="relative block aspect-square w-full overflow-hidden bg-black"
                    title="Set as cover"
                  >
                    <Image
                      src={image}
                      alt={`${activeProject.title} gallery preview`}
                      fill
                      sizes="7rem"
                      className="object-cover"
                    />
                  </button>
                  <div className="mt-1 grid grid-cols-3 gap-1 font-mono text-[9px] uppercase">
                    <button
                      type="button"
                      onClick={() => moveGalleryImage(index, -1)}
                      disabled={index === 0}
                      className="border border-black disabled:opacity-30"
                    >
                      Up
                    </button>
                    <button
                      type="button"
                      onClick={() => moveGalleryImage(index, 1)}
                      disabled={index === (activeProject.gallery ?? []).length - 1}
                      className="border border-black disabled:opacity-30"
                    >
                      Dn
                    </button>
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(index)}
                      className="border border-black hover:bg-[#ff4f1f]"
                    >
                      Del
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={saveProjects}
                disabled={isSaving || projects.length === 0}
                className="border border-black bg-black px-4 py-3 font-mono text-xs uppercase text-white disabled:opacity-40"
              >
                {isSaving ? "Saving" : "Save all"}
              </button>
              <button
                type="button"
                onClick={deleteActive}
                disabled={!activeProject.id}
                className="border border-black px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-[#ff4f1f] disabled:opacity-40"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={duplicateActive}
                disabled={!activeProject.id}
                className="col-span-2 border border-black px-4 py-3 font-mono text-xs uppercase transition-colors hover:bg-[#d7ff38] disabled:opacity-40"
              >
                Duplicate project
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
