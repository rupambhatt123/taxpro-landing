import Image from "next/image";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
};

export default function Footer() {
  const common = websiteData.common;
  const footer = websiteData.categories.TaxConsulting.sections.Footer.variants.TaxFooter1;

  const activeSocials = common.socialLinks.filter((s) => footer.socialIds.includes(s.id));

  return (
    <footer className="bg-[#061B2E] text-white pt-12 pb-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a href={footer.homeHref} className="inline-block">
              <div className="relative h-12 w-44 sm:h-14 sm:w-48">
                <Image
                  src={footer.logo}
                  alt={footer.logoAlt}
                  fill
                  sizes="192px"
                  className="object-contain object-left"
                />
              </div>
            </a>

            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-md">
              {footer.description}
            </p>

            <div className="flex items-center gap-3 pt-1">
              {activeSocials.map((item) => {
                const Icon = socialIconMap[item.id] || Globe;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#00A859] text-white flex items-center justify-center transition"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-base font-bold text-white mb-4">{footer.quickLinksHeading}</h3>
            <ul className="space-y-2.5">
              {footer.quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#00A859] text-xs sm:text-sm transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-base font-bold text-white mb-4">{footer.contactHeading}</h3>

            <div className="flex items-start gap-3 text-gray-300 text-xs sm:text-sm">
              <MapPin className="w-4 h-4 text-[#00A859] flex-shrink-0 mt-1" />
              <span>{common.address}</span>
            </div>

            <div className="flex items-center gap-3 text-gray-300 text-xs sm:text-sm">
              <Phone className="w-4 h-4 text-[#00A859] flex-shrink-0" />
              <a href={`tel:${common.phone.replace(/\s+/g, "")}`} className="hover:text-[#00A859]">
                {common.phone}
              </a>
            </div>

            <div className="flex items-center gap-3 text-gray-300 text-xs sm:text-sm">
              <Mail className="w-4 h-4 text-[#00A859] flex-shrink-0" />
              <a href={`mailto:${common.email}`} className="hover:text-[#00A859]">
                {common.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>{footer.copyright}</p>
          <p>
            {footer.poweredByPrefix}{" "}
            <a
              href={footer.poweredBy.href}
              target="_blank"
              rel="noreferrer"
              className="text-[#00A859] font-semibold hover:underline"
            >
              {footer.poweredBy.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}