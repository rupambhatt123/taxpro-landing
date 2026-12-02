"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, ArrowRight, Menu, X } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function Navbar() {
  const common = websiteData.common;
  const header = websiteData.categories.TaxConsulting.sections.Header.variants.TaxNavbar1;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState(header.navLinks[0]?.id || "home");

  useEffect(() => {
    const allIds = [...header.navLinks.map((l) => l.id), header.ctaButton.id];

    const handleScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 60) {
        setActiveId(header.ctaButton.id);
        return;
      }

      const scrollPos = window.scrollY + 140;
      let currentActive = allIds[0];

      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            currentActive = id;
            break;
          }
        }
      }

      setActiveId(currentActive);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [header.navLinks, header.ctaButton.id]);

  const isContactActive = activeId === header.ctaButton.id;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-4">
        <a
          href={header.homeHref}
          onClick={() => {
            setActiveId(header.navLinks[0]?.id || "home");
            setMobileOpen(false);
          }}
          className="flex items-center flex-shrink-0"
        >
          <span className="sr-only">{header.srText}</span>
          <div className="relative h-12 w-40 sm:h-14 sm:w-48 lg:h-16 lg:w-52">
            <Image
              src={header.logo}
              alt={header.logoAlt}
              fill
              priority
              sizes="(max-width: 640px) 160px, (max-width: 1024px) 192px, 208px"
              className="object-contain object-left"
            />
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-6">
          {header.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative py-2 text-xs font-extrabold tracking-wider whitespace-nowrap transition-colors ${
                  isActive ? "text-[#00A859]" : "text-[#0A1A2F] hover:text-[#00A859]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00A859] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-4 flex-shrink-0">
          <a
            href={`tel:${common.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-[#EAF8F1] text-[#0A1A2F] group-hover:bg-[#00A859] group-hover:text-white flex items-center justify-center transition-colors">
              <Phone className="w-4 h-4 fill-current" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#0A1A2F] leading-tight whitespace-nowrap">
                {common.phone}
              </p>
              <p className="text-[11px] text-gray-500 leading-tight whitespace-nowrap">
                {header.callSubtext}
              </p>
            </div>
          </a>

          <a
            href={header.ctaButton.href}
            onClick={() => setActiveId(header.ctaButton.id)}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-extrabold tracking-wider whitespace-nowrap transition-all ${
              isContactActive
                ? "bg-[#0A1A2F] text-white ring-2 ring-[#00A859] ring-offset-2 shadow-md"
                : "bg-[#00A859] hover:bg-[#00924D] text-white shadow-xs"
            }`}
          >
            <span>{header.ctaButton.label}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex xl:hidden items-center gap-2">
          <a
            href={`tel:${common.phone.replace(/\s+/g, "")}`}
            aria-label={common.phone}
            className="w-10 h-10 rounded-full bg-[#EAF8F1] text-[#00A859] flex items-center justify-center"
          >
            <Phone className="w-4 h-4 fill-current" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={header.menuAriaLabel}
            aria-expanded={mobileOpen}
            className="p-2.5 rounded-xl text-[#0A1A2F] hover:bg-gray-100 transition cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 px-4 sm:px-6 pt-4 pb-6 space-y-2 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
          {header.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => {
                  setActiveId(link.id);
                  setMobileOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-extrabold tracking-wider transition-colors ${
                  isActive
                    ? "bg-[#EAF8F1] text-[#00A859]"
                    : "text-[#0A1A2F] hover:bg-gray-50"
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-[#00A859]" />}
              </a>
            );
          })}

          <div className="pt-3 border-t border-gray-100 space-y-3">
            <a
              href={`tel:${common.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gray-50 text-[#0A1A2F]"
            >
              <div className="w-9 h-9 rounded-full bg-[#EAF8F1] text-[#00A859] flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 fill-current" />
              </div>
              <div>
                <p className="text-xs font-extrabold">{common.phone}</p>
                <p className="text-[11px] text-gray-500">{header.callSubtext}</p>
              </div>
            </a>

            <a
              href={header.ctaButton.href}
              onClick={() => {
                setActiveId(header.ctaButton.id);
                setMobileOpen(false);
              }}
              className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-wider transition ${
                isContactActive
                  ? "bg-[#0A1A2F] text-white ring-2 ring-[#00A859]"
                  : "bg-[#00A859] hover:bg-[#00924D] text-white"
              }`}
            >
              <span>{header.ctaButton.label}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}