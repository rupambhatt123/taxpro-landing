import Image from "next/image";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function HeroBanner() {
  const hero = websiteData.categories.TaxConsulting.sections.Hero.variants.TaxHero1;

  return (
    <section id={hero.sectionId} className="w-full pt-3 sm:pt-4 pb-2 sm:pb-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#061B2E] rounded-2xl sm:rounded-3xl overflow-hidden min-h-[420px] sm:min-h-[460px] lg:min-h-[490px] flex flex-col lg:flex-row items-center px-5 sm:px-10 lg:px-12">
          <div className="relative z-20 w-full lg:w-[56%] pt-8 pb-4 sm:pt-10 sm:pb-5 lg:py-12">
            <div className="max-w-xl">
              <h1 className="text-[26px] sm:text-4xl lg:text-[46px] font-extrabold text-white leading-[1.16] tracking-tight">
                {hero.headlineLine1} <br />
                {hero.headlineLine2}{" "}
                <span className="inline-block bg-[#00A859] text-white px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-md my-1 shadow-sm">
                  {hero.headlineHighlight}
                </span>{" "}
                <br />
                {hero.headlineLine3}
              </h1>

              <p className="mt-3 sm:mt-4 text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-lg">
                {hero.subheadline}
              </p>

              <div className="hidden lg:block mt-6">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#00A859] hover:bg-[#00924D] text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase transition shadow-md"
                >
                  {hero.primaryCta.label}
                </a>
              </div>
            </div>
          </div>

          <div className="relative w-full h-[250px] sm:h-[330px] lg:h-[420px] lg:w-[44%] rounded-2xl overflow-hidden my-2 lg:my-6">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover object-top sm:object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#061B2E] via-[#061B2E]/25 to-transparent lg:hidden pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#061B2E] to-transparent lg:hidden pointer-events-none" />

            <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#061B2E] via-[#061B2E]/45 via-20% to-transparent pointer-events-none" />
          </div>

          <div className="relative z-20 lg:hidden w-full pt-3 pb-7">
            <a
              href={hero.primaryCta.href}
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#00A859] hover:bg-[#00924D] text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase transition shadow-md"
            >
              {hero.primaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}