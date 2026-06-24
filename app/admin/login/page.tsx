import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Header from "@/components/header";
import { isAdminAuthenticated, isUsingFallbackAdminPassword } from "@/lib/admin-auth";
import AdminLogin from "./AdminLogin";

export const metadata: Metadata = {
  title: "Admin Login / Andry Januar",
  description: "Secure login for the works CMS.",
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin/works");
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f3f0e8] px-5 pb-16 pt-32 text-black md:px-12 md:pb-24 md:pt-44">
        <div className="grid border-t border-black pt-3 font-mono text-[10px] uppercase md:grid-cols-12 md:text-xs">
          <p className="md:col-span-3">Admin / Secure entry</p>
          <p className="mt-1 md:col-span-3 md:col-start-10 md:mt-0 md:text-right">
            Works CMS
          </p>
        </div>

        <h1 className="font-textan my-12 max-w-5xl text-[4rem] uppercase leading-[0.72] md:my-16 md:text-[10rem]">
          Locked
          <br />
          Studio
        </h1>

        {isUsingFallbackAdminPassword() ? (
          <p className="max-w-xl border-y border-black py-3 font-mono text-[10px] uppercase leading-relaxed md:text-xs">
            Local fallback password: andry-admin-2026. For deploy, set ADMIN_PASSWORD and
            ADMIN_SESSION_SECRET.
          </p>
        ) : null}

        <AdminLogin />
      </main>
    </>
  );
}
