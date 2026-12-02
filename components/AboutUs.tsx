import Image from "next/image";
import { Users2, ShieldCheck, FileCheck2, TrendingUp, LucideIcon } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

const iconMap: Record<string, LucideIcon> = {
  users: Users2,
  shield: ShieldCheck,
  fileCheck: FileCheck2,
  trendingUp: TrendingUp,
};

export default function AboutUs() {
  const about = websiteData.categories.TaxConsulting.sections.About.variants.TaxAbout1;

  return (
    <section id={about.sectionId} className="py-10 sm:py-12 lg:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-3 sm:space-y-4">
            <div className="relative h-48 sm:h-60 w-full rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={about.images.top}
                alt={about.headingStart}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative h-36 sm:h-48 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src={about.images.bottomLeft}
                  alt={about.headingHighlight}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative h-36 sm:h-48 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src={about.images.bottomRight}
                  alt={about.eyebrow}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3F7EC] border border-[#00A859]/30 text-[#008A44]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00A859]" />
              <span className="text-xs font-extrabold uppercase tracking-wider">{about.eyebrow}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1A2F] leading-tight">
              {about.headingStart}{" "}
              <span className="text-[#00A859]">{about.headingHighlight}</span>
            </h2>

            <div className="p-3.5 sm:p-4 rounded-xl bg-[#EAF8F1] border-l-4 border-[#00A859] text-xs sm:text-sm font-medium text-[#0A1A2F] leading-relaxed">
              {about.highlightBoxText}
            </div>

            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{about.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {about.features.map((feat) => {
                const Icon = iconMap[feat.icon] || Users2;
                return (
                  <div
                    key={feat.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#FBFDFA] border border-gray-100"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#EAF8F1] text-[#00A859] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#0A1A2F]">{feat.title}</h3>
                      <p className="text-[11px] sm:text-xs text-gray-500">{feat.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}