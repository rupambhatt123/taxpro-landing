"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Check, LucideIcon } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

const iconMap: Record<string, LucideIcon> = {
  phone: Phone,
  mail: Mail,
  mapPin: MapPin,
};

export default function ContactSection() {
  const contact = websiteData.categories.TaxConsulting.sections.Contact.variants.TaxContact1;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id={contact.sectionId} className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3F7EC] text-[#008A44] text-xs font-black uppercase mb-2.5">
                <span>{contact.eyebrow}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1A2F] leading-tight">
                {contact.headingLine1} {contact.headingLine2}{" "}
                <span className="text-[#00A859]">{contact.headingHighlight}</span>
              </h2>

              <p className="mt-2.5 text-gray-600 text-xs sm:text-sm leading-relaxed">
                {contact.description}
              </p>
            </div>

            <div className="space-y-3">
              {contact.details.map((item, idx) => {
                const Icon = iconMap[item.icon] || MapPin;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-[#FBFDFA] border border-gray-100"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#EAF8F1] text-[#00A859] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase">{item.label}</h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-bold text-[#0A1A2F] hover:text-[#00A859]"
                        >
                          {item.text}
                        </a>
                      ) : (
                        <p className="text-xs sm:text-sm font-semibold text-[#0A1A2F]">{item.text}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-md">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#00A859] text-white flex items-center justify-center">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-[#0A1A2F]">{contact.form.successHeading}</h3>
                  <p className="text-gray-600 text-sm max-w-md mx-auto">
                    {contact.form.successMessage}
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1A2F] mb-1">
                    {contact.form.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mb-5">{contact.form.subheading}</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                          {contact.form.nameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={contact.form.namePlaceholder}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#00A859]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                          {contact.form.emailLabel}
                        </label>
                        <input
                          type="email"
                          required
                          placeholder={contact.form.emailPlaceholder}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#00A859]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                          {contact.form.phoneLabel}
                        </label>
                        <input
                          type="tel"
                          placeholder={contact.form.phonePlaceholder}
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#00A859]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                          {contact.form.serviceLabel}
                        </label>
                        <input
                          type="text"
                          placeholder={contact.form.servicePlaceholder}
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#00A859]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">
                        {contact.form.messageLabel}
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder={contact.form.messagePlaceholder}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#00A859] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#00A859] hover:bg-[#00924D] text-white text-xs sm:text-sm font-bold uppercase rounded-xl transition cursor-pointer"
                    >
                      <span>{contact.form.submitLabel}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 w-full h-80 sm:h-96 rounded-3xl overflow-hidden border border-gray-100 shadow-xs">
          <iframe
            src={contact.mapLocation.embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={contact.mapLocation.label}
          />
        </div>
      </div>
    </section>
  );
}