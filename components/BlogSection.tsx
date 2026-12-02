"use client";

import { useState } from "react";
import Image from "next/image";
import { User, ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function BlogSection() {
  const content = websiteData.categories.TaxConsulting.sections.Blog.variants.TaxBlog1;
  const posts = content.posts || [];

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(posts.length / 3));
  const startIndex = (currentPage - 1) * 3;
  const visiblePosts = posts.slice(startIndex, startIndex + 3);

  const [mobileIndex, setMobileIndex] = useState(0);

  const prevMobileSlide = () => {
    setMobileIndex((prev) => (prev === 0 ? posts.length - 1 : prev - 1));
  };

  const nextMobileSlide = () => {
    setMobileIndex((prev) => (prev === posts.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id={content.sectionId} className="py-10 sm:py-12 lg:py-14 bg-white">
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
          {posts.map((item, index) => {
            if (index !== mobileIndex) return null;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-xs flex flex-col p-3.5"
              >
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-3.5 bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-[#00A859] text-white rounded-lg px-2.5 py-1 text-center shadow-sm">
                    <span className="block text-sm font-extrabold leading-tight">{item.dateDay}</span>
                    <span className="block text-[10px] font-medium uppercase">{item.dateMonth}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1.5">
                  <User className="w-3.5 h-3.5 text-[#00A859]" />
                  <span>{item.author}</span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[#0A1A2F] leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.description}</p>
              </div>
            );
          })}

          {posts.length > 1 && (
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prevMobileSlide}
                aria-label="Previous"
                className="w-9 h-9 rounded-full border border-gray-200 bg-white text-[#0A1A2F] hover:border-[#00A859] hover:text-[#00A859] flex items-center justify-center shadow-2xs transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {posts.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMobileIndex(idx)}
                    aria-label={item.title}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === mobileIndex ? "w-5 bg-[#00A859]" : "w-2 bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextMobileSlide}
                aria-label="Next"
                className="w-9 h-9 rounded-full border border-gray-200 bg-white text-[#0A1A2F] hover:border-[#00A859] hover:text-[#00A859] flex items-center justify-center shadow-2xs transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6">
          {visiblePosts.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-md transition flex flex-col p-4"
            >
              <div className="relative h-48 lg:h-52 w-full rounded-xl overflow-hidden mb-3.5 bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
                <div className="absolute top-3 right-3 bg-[#00A859] text-white rounded-lg px-2.5 py-1 text-center shadow-sm">
                  <span className="block text-base font-extrabold leading-tight">{item.dateDay}</span>
                  <span className="block text-[10px] font-medium uppercase">{item.dateMonth}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
                <User className="w-3.5 h-3.5 text-[#00A859]" />
                <span>{item.author}</span>
              </div>

              <h3 className="text-base font-bold text-[#0A1A2F] leading-snug mb-2">{item.title}</h3>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="hidden md:flex mt-6 items-center justify-start gap-2 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="w-9 h-9 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-600 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-lg text-xs font-bold cursor-pointer ${
                currentPage === page
                  ? "bg-[#00A859] text-white"
                  : "border border-gray-200 bg-white text-gray-600"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="w-9 h-9 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-600 disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}