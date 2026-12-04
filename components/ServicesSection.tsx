"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ChevronDown } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function ServicesSection() {
  const services = websiteData.categories.TaxConsulting.sections.Services.variants.TaxServices1;
  const [activeSlug, setActiveSlug] = useState(services.items[0]?.id || "");

  const current = services.items.find((s) => s.id === activeSlug) || services.items[0];

  return (
    <section id={services.sectionId} className="py-6 sm:py-8 lg:py-9 bg-[#FBFDFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3F7EC] border border-[#00A859]/30 text-[#008A44] mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A859]" />
            <span className="text-xs font-extrabold uppercase tracking-wider">{services.eyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1A2F]">
            {services.headingStart}{" "}
            <span className="text-[#00A859]">{services.headingHighlight}</span>
          </h2>
          <p className="mt-2.5 text-gray-500 text-xs sm:text-sm leading-relaxed">
            {services.description}
          </p>
        </div>

        <div className="md:hidden mb-5">
          <div className="relative">
            <select
              value={current?.id || ""}
              onChange={(e) => setActiveSlug(e.target.value)}
              aria-label={services.eyebrow}
              className="w-full appearance-none rounded-xl border border-[#00A859]/40 bg-white px-4 py-3 pr-10 text-sm font-bold text-[#0A1A2F] shadow-2xs focus:border-[#00A859] focus:outline-none cursor-pointer"
            >
              {services.items.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#00A859] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div className="hidden md:flex flex-wrap justify-center gap-2.5 mb-8">
          {services.items.map((item) => {
            const isSelected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSlug(item.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
                  isSelected
                    ? "bg-[#00A859] text-white shadow-sm"
                    : "bg-white text-[#0A1A2F] border border-gray-200 hover:border-[#00A859]"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {current && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 relative h-52 sm:h-64 lg:h-72 rounded-xl sm:rounded-2xl overflow-hidden bg-gray-50">
              <Image
                src={current.image}
                alt={current.heading}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#0A1A2F]">
                {current.heading}
              </h3>
              <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">{current.desc1}</p>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{current.desc2}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {current.keyBenefits.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#0A1A2F]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00A859] flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}