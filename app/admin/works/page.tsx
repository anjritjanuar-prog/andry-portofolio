import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Header from "@/components/header";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import WorksAdmin from "./WorksAdmin";

export const metadata: Metadata = {
  title: "Admin / Works",
  description: "Local CMS editor for selected works.",
};

export const dynamic = "force-dynamic";

export default async function AdminWorksPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f3f0e8] px-5 pb-16 pt-32 text-black md:px-12 md:pb-24 md:pt-44">
        <div className="grid border-t border-black pt-3 font-mono text-[10px] uppercase md:grid-cols-12 md:text-xs">
          <p className="md:col-span-3">Admin / Works CMS</p>
          <p className="mt-1 md:col-span-3 md:col-start-10 md:mt-0 md:text-right">
            Local JSON editor
          </p>
        </div>

        <h1 className="font-textan my-12 text-[4rem] uppercase leading-[0.72] md:my-16 md:text-[10rem]">
          Works
          <br />
          Control
        </h1>

        <WorksAdmin />
      </main>
    </>
  );
}
