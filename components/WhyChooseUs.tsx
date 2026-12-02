import Image from "next/image";
import { FileSearch, BarChart3, Award, LucideIcon } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

const iconMap: Record<string, LucideIcon> = {
  fileSearch: FileSearch,
  barChart: BarChart3,
  award: Award,
};

export default function WhyChooseUs() {
  const content = websiteData.categories.TaxConsulting.sections.WhyChooseUs.variants.TaxWhyChoose1;

  return (
    <section id={content.sectionId} className="w-full bg-white py-9 sm:py-11 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7 items-center">
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3F7EC] border border-[#00A859]/30 text-[#008A44]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00A859]" />
              <span className="text-xs font-extrabold uppercase tracking-wider">{content.eyebrow}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1A2F] leading-tight">
              {content.headingLine1} <br />
              {content.headingLine2}{" "}
              <span className="text-[#00A859]">{content.headingHighlight}</span>
            </h2>

            <div className="w-12 h-1 bg-[#00A859] rounded-full" />

            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">{content.desc1}</p>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{content.desc2}</p>
          </div>

          <div className="lg:col-span-4">
            <div className="relative w-full h-72 sm:h-80 lg:h-[360px] rounded-tl-[44px] rounded-br-[44px] rounded-tr-2xl rounded-bl-2xl overflow-hidden shadow-md border-4 border-white bg-gray-50">
              <Image
                src={content.centerImage}
                alt={content.centerImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5 sm:gap-3">
            {content.steps.map((step) => {
              const StepIcon = iconMap[step.icon] || Award;
              return (
                <div
                  key={step.id}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-gray-100 shadow-xs flex items-start gap-3"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#EAF8F1] flex items-center justify-center text-[#00A859] flex-shrink-0">
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded-full bg-sky-50 text-sky-600 text-[11px] font-black mb-1">
                      {step.step}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#0A1A2F] mb-0.5">
                      {step.title}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}