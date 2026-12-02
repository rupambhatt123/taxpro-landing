"use client";

import { useState, useEffect } from "react";
import { Coins, ThumbsUp, Headset, Trophy, LucideIcon } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

const iconMap: Record<string, LucideIcon> = {
  coins: Coins,
  thumbsUp: ThumbsUp,
  headset: Headset,
  trophy: Trophy,
};

function AnimatedCounter({ value }: { value: string }) {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const prefix = match ? match[1] : "";
  const target = match ? parseInt(match[2], 10) : 0;
  const suffix = match ? match[3] : value;

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!match) return;

    let frameId: number;
    const duration = 1600;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  if (!match) return <>{value}</>;

  return (
    <>
      {prefix}
      {count}
      {suffix}
    </>
  );
}

export default function StatsCounter() {
  const stats = websiteData.categories.TaxConsulting.sections.StatsCounter.variants.TaxStats1;

  return (
    <section className="py-4 sm:py-5 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#061B2E] rounded-2xl p-4 sm:p-5 lg:p-6 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.items.map((item) => {
              const Icon = iconMap[item.icon] || Coins;
              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#00A859]/20 text-[#00A859] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl lg:text-2xl font-black text-white leading-tight">
                      <AnimatedCounter value={item.value} />
                    </p>
                    <p className="text-[11px] sm:text-xs text-gray-300 font-medium mt-0.5">
                      {item.label}
                    </p>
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