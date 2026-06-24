"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const menus = [
  { label: "About", href: "/about", note: "CV / profile" },
  { label: "Works", href: "/works", note: "Selected output" },
  { label: "Services", href: "/services", note: "Practice menu" },
  { label: "Contact", href: "/contact", note: "Start a thing" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoverLogo, setHoverLogo] = useState(false);

  const showLogoText = scrolled || hoverLogo || open;
  const isDarkPage =
    pathname.startsWith("/works") || pathname === "/services" || pathname === "/contact";
  const useLightLockup = open || isDarkPage;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-5 py-5 md:px-12 md:py-6">
        <Link
          href="/"
          aria-label="Back to top"
          onMouseEnter={() => setHoverLogo(true)}
          onMouseLeave={() => setHoverLogo(false)}
          className="group flex items-center gap-4 md:gap-6"
        >
          <span className="relative block h-16 w-16 md:h-24 md:w-24">
            <Image
              src="/logo-a26.png"
              alt="A26 Logo"
              fill
              preload
              sizes="(max-width: 767px) 64px, 96px"
              className={`object-contain transition duration-300 ${
                useLightLockup ? "invert" : ""
              }`}
            />
          </span>

          <span
            className={`hidden border-l pl-4 font-mono text-[10px] uppercase leading-[1.15] transition duration-300 md:block ${
              useLightLockup ? "border-white/40 text-white" : "border-black/40 text-black"
            } ${
              showLogoText
                ? "translate-x-0 opacity-100"
                : "-translate-x-3 opacity-0 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            }`}
          >
            Andry Januar
            <br />
            Selected project
            <br />
            A26 / ID
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`relative z-[60] flex h-10 min-w-24 items-center justify-between border px-3 font-mono text-[10px] uppercase transition md:h-11 md:min-w-28 ${
            open
              ? "border-white bg-white text-black"
              : "border-black bg-white/80 text-black backdrop-blur hover:bg-black hover:text-white"
          }`}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="text-base leading-none">{open ? "-" : "+"}</span>
        </button>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black text-white transition-transform duration-500 ease-in-out ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-5 pb-8 pt-28 md:px-12 md:pb-10 md:pt-32">
          <div className="grid border-t border-white/30 pt-3 font-mono text-[10px] uppercase text-white/50 md:grid-cols-12 md:text-xs">
            <span className="md:col-span-3">Navigation index</span>
            <span className="hidden md:col-span-3 md:col-start-10 md:block md:text-right">
              Portfolio / 2026
            </span>
          </div>

          <nav className="mt-8 flex flex-col">
            {menus.map((menu, index) => (
              <Link
                key={menu.label}
                href={menu.href}
                onClick={() => setOpen(false)}
                className="group grid min-h-20 grid-cols-[2.25rem_1fr] items-center border-b border-white/20 py-4 transition-colors hover:bg-[#d7ff38] hover:px-3 hover:text-black md:min-h-24 md:grid-cols-[4rem_1fr_14rem] md:hover:px-4"
              >
                <span className="font-mono text-xs opacity-50 group-hover:opacity-100">
                  0{index + 1}
                </span>
                <span className="font-textan text-5xl uppercase leading-[0.82] transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl md:text-8xl md:leading-[0.78] lg:text-9xl">
                  {menu.label}
                </span>
                <span className="col-start-2 mt-2 font-mono text-[10px] uppercase opacity-50 group-hover:opacity-100 md:col-start-auto md:mt-0 md:text-right md:text-xs">
                  {menu.note}
                </span>
              </Link>
            ))}
          </nav>

          <div className="grid gap-4 border-t border-white/30 pt-4 font-mono text-[10px] uppercase text-white/60 md:grid-cols-3 md:text-xs">
            <p>Graphic Designer / UI Designer</p>
            <p>Brand identity, website, illustration, UI/UX</p>
            <a className="hover:text-[#d7ff38]" href="mailto:anjritjanuar@gmail.com">
              anjritjanuar@gmail.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
