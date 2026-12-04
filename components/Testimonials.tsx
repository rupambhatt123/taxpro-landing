"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function Testimonials() {
  const content = websiteData.categories.TaxConsulting.sections.Testimonials.variants.TaxTestimonials1;
  const items = content.items || [];
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const visibleDesktopItems =
    items.length <= 3
      ? items
      : Array.from({ length: 3 }, (_, offset) => items[(activeIndex + offset) % items.length]);

  return (
    <section id={content.sectionId} className="py-6 sm:py-8 lg:py-9 bg-[#FBFDFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3F7EC] border border-[#00A859]/30 text-[#008A44] mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A859]" />
            <span className="text-xs font-extrabold uppercase tracking-wider">{content.eyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1A2F]">
            {content.headingStart}{" "}
            <span className="text-[#00A859]">{content.headingHighlight}</span>
          </h2>
          <p className="mt-2.5 text-gray-500 text-xs sm:text-sm max-w-xl mx-auto">
            {content.description}
          </p>
        </div>

        <div className="md:hidden">
          {items[activeIndex] && (
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: items[activeIndex].rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#00A859]/30" />
                </div>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {items[activeIndex].quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3.5 border-t border-gray-100">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image
                    src={items[activeIndex].avatar}
                    alt={items[activeIndex].author}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#0A1A2F]">
                    {items[activeIndex].author}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500">{items[activeIndex].role}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6">
          {visibleDesktopItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 lg:p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#00A859]/30" />
                </div>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{item.quote}</p>
              </div>

              <div className="flex items-center gap-3 pt-3.5 border-t border-gray-100">
                <div className="relative w-11 h-11 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0A1A2F]">{item.author}</h3>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 1 && (
          <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white text-[#0A1A2F] hover:border-[#00A859] hover:text-[#00A859] flex items-center justify-center shadow-2xs transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={item.author}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? "w-5 bg-[#00A859]" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next"
              className="w-9 h-9 rounded-full border border-gray-200 bg-white text-[#0A1A2F] hover:border-[#00A859] hover:text-[#00A859] flex items-center justify-center shadow-2xs transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}