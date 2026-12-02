export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface CommonData {
  logo: string;
  siteNamePrimary: string;
  siteNameAccent: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  poweredBy: {
    label: string;
    href: string;
  };
  socialLinks: SocialLinkItem[];
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface HeaderVariantData {
  logo: string;
  logoAlt: string;
  srText: string;
  homeHref: string;
  menuAriaLabel: string;
  callSubtext: string;
  navLinks: NavLinkItem[];
  ctaButton: {
    id: string;
    label: string;
    href: string;
  };
}

export interface HeroVariantData {
  sectionId: string;
  headlineLine1: string;
  headlineLine2: string;
  headlineHighlight: string;
  headlineLine3: string;
  subheadline: string;
  image: string;
  imageAlt: string;
  primaryCta: {
    label: string;
    href: string;
  };
}

export interface AboutFeatureItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
}

export interface AboutVariantData {
  sectionId: string;
  eyebrow: string;
  headingStart: string;
  headingHighlight: string;
  highlightBoxText: string;
  description: string;
  images: {
    top: string;
    bottomLeft: string;
    bottomRight: string;
  };
  features: AboutFeatureItem[];
}

export interface StatCounterItem {
  id: string;
  value: string;
  label: string;
  icon: string;
}

export interface StatsVariantData {
  items: StatCounterItem[];
}

export interface ServiceItem {
  id: string;
  name: string;
  image: string;
  heading: string;
  desc1: string;
  desc2: string;
  keyBenefits: string[];
}

export interface ServicesVariantData {
  sectionId: string;
  eyebrow: string;
  headingStart: string;
  headingHighlight: string;
  description: string;
  items: ServiceItem[];
}

export interface WhyChooseStepItem {
  id: string;
  step: string;
  title: string;
  desc: string;
  icon: string;
}

export interface WhyChooseVariantData {
  sectionId: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  headingHighlight: string;
  desc1: string;
  desc2: string;
  centerImage: string;
  centerImageAlt: string;
  steps: WhyChooseStepItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface TestimonialsVariantData {
  sectionId: string;
  eyebrow: string;
  headingStart: string;
  headingHighlight: string;
  description: string;
  items: TestimonialItem[];
}

export interface BlogPostItem {
  id: string;
  dateDay: string;
  dateMonth: string;
  image: string;
  author: string;
  title: string;
  description: string;
}

export interface BlogVariantData {
  sectionId: string;
  eyebrow: string;
  headingStart: string;
  headingHighlight: string;
  description: string;
  posts: BlogPostItem[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQVariantData {
  sectionId: string;
  eyebrow: string;
  headingStart: string;
  headingHighlight: string;
  description: string;
  sidebarImage: string;
  sidebarImageAlt: string;
  items: FAQItem[];
}

export interface ContactDetailItem {
  icon: string;
  label: string;
  text: string;
  href?: string;
}

export interface ContactVariantData {
  sectionId: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  headingHighlight: string;
  description: string;
  details: ContactDetailItem[];
  mapLocation: {
    embedUrl: string;
    label: string;
  };
  form: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successHeading: string;
    successMessage: string;
  };
}

export interface FooterVariantData {
  logo: string;
  logoAlt: string;
  homeHref: string;
  description: string;
  quickLinksHeading: string;
  quickLinks: { label: string; href: string }[];
  contactHeading: string;
  socialIds: string[];
  copyright: string;
  poweredByPrefix: string;
  poweredBy: {
    label: string;
    href: string;
  };
}

export interface WebsiteData {
  common: CommonData;
  categories: {
    TaxConsulting: {
      templateComponents: {
        "template-1": {
          shared: {
            Header: string;
            Footer: string;
          };
          pages: {
            home: {
              components: { key: string; component: string }[];
            };
          };
        };
      };
      sections: {
        Header: { variants: { TaxNavbar1: HeaderVariantData } };
        Hero: { variants: { TaxHero1: HeroVariantData } };
        About: { variants: { TaxAbout1: AboutVariantData } };
        StatsCounter: { variants: { TaxStats1: StatsVariantData } };
        Services: { variants: { TaxServices1: ServicesVariantData } };
        WhyChooseUs: { variants: { TaxWhyChoose1: WhyChooseVariantData } };
        Testimonials: { variants: { TaxTestimonials1: TestimonialsVariantData } };
        Blog: { variants: { TaxBlog1: BlogVariantData } };
        FAQ: { variants: { TaxFAQ1: FAQVariantData } };
        Contact: { variants: { TaxContact1: ContactVariantData } };
        Footer: { variants: { TaxFooter1: FooterVariantData } };
      };
    };
  };
}