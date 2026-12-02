"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function FAQSection() {
  const faqContent = websiteData.categories.TaxConsulting.sections.FAQ.variants.TaxFAQ1;
  const items = faqContent.items || [];
  const [openFaq, setOpenFaq] = useState<string>(items[0]?.id || "01");

  return (
    <section id={faqContent.sectionId} className="py-8 sm:py-10 lg:py-12 bg-[#FBFDFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3F7EC] border border-[#00A859]/30 text-[#008A44] mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A859]" />
            <span className="text-xs font-extrabold uppercase tracking-wider">{faqContent.eyebrow}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1A2F]">
            {faqContent.headingStart}{" "}
            <span className="text-[#00A859]">{faqContent.headingHighlight}</span>
          </h2>

          <p className="mt-2 text-gray-500 text-xs sm:text-sm max-w-xl mx-auto">
            {faqContent.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 space-y-2.5">
            {items.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition overflow-hidden ${
                    isOpen ? "bg-[#EAF8F1] border-emerald-300" : "bg-white border-gray-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? "" : faq.id)}
                    className="w-full px-3.5 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between text-left gap-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                          isOpen ? "bg-[#00A859] text-white" : "bg-[#EAF8F1] text-[#00A859]"
                        }`}
                      >
                        {faq.id}
                      </span>
                      <span className="font-semibold text-[#0A1A2F] text-xs sm:text-sm leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 transition-transform flex-shrink-0 ${
                        isOpen ? "rotate-180 text-[#00A859]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-3.5 sm:px-4 pb-3.5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed pl-14 sm:pl-[60px] border-t border-emerald-200/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-xs p-3">
            <div className="relative h-64 sm:h-80 lg:h-[360px] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-gray-50">
              <Image
                src={faqContent.sidebarImage}
                alt={faqContent.sidebarImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}