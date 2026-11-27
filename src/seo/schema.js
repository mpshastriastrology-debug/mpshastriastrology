import { HOME_FAQS } from "./faqData.js";
import { CONSULTATION_PATHS } from "../consultation/consultationPaths.js";

export const SITE_URL = "https://www.mpshastriastrology.com";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const PERSON_ID = `${SITE_URL}/#person`;

export const GEO_LAT = 13.0118837;
export const GEO_LNG = 77.5447832;

export const OFFICE_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "4th Main Rd, Govindaraja Nagar Ward, Govindaraja Nagar, Vijayanagar",
  addressLocality: "Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560040",
  addressCountry: "IN",
};

export const GOOGLE_BUSINESS_URL =
  "https://www.google.com/maps/place/MP+Shastri+Astrology/@13.0118837,77.5447832,17z/data=!3m1!4b1!4m6!3m5!1s0x16aa14d0ea09c97:0xa9986dcd989e9ba4!8m2!3d13.0118837!4d77.5447832";

export const INSTAGRAM_URL = "https://www.instagram.com/mp_shastri_astrology/";

export const ROUTE_LABELS = {
  "/": "Home",
  "/about": "About",
  "/services": "Services",
  "/contact": "Contact",
  "/astrology": "Vedic Astrology",
  "/vastu": "Vastu Shastra",
  "/face-reading": "Face Reading",
  "/tantra": "Spiritual Healing",
  "/astrologer-in-bangalore": "Astrologer in Bangalore",
  "/online-astrologer": "Online Astrologer",
  "/astrologer-in-india": "Astrologer in India",
  "/vastu-expert": "Vastu Expert",
  "/astrologyservices": "Astrology Services",
  "/consultation": "Consultations",
  "/horoscope-reading": "Horoscope Reading",
  "/career-astrology": "Career Astrology",
  "/marriage-matching": "Marriage Matching",
  "/financial-solutions": "Financial Solutions",
  "/love-relationships": "Love & Relationships",
  "/family-conflict-resolution": "Family Conflict Resolution",
  "/business-astrology": "Business Astrology",
  "/vastu-consultation": "Vastu Consultation",
  "/numerology-consultation": "Numerology Consultation",
  "/foreign-settlement": "Foreign Settlement",
  "/health-astrology": "Health Astrology",
  "/quora-consultation": "Quora Consultation",
};

const SERVICE_PATHS = new Set(CONSULTATION_PATHS);

const organizationSchema = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "MP Shastri Astrology",
  url: SITE_URL,
  logo: `${SITE_URL}/images/opt/MPShastriLogo-192w.webp`,
  image: `${SITE_URL}/images/opt/mp-shastri-astrology-960w.webp`,
  telephone: "+918073258799",
  email: "mpshastriastrology@gmail.com",
  sameAs: [
    GOOGLE_BUSINESS_URL,
    "https://www.facebook.com/share/1Zr42k8BYn/?mibextid=wwXIfr",
    INSTAGRAM_URL,
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+918073258799",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Kannada", "Hindi"],
  },
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "MP Shastri Astrology",
  description:
    "Vedic astrology, Vastu Shastra, and spiritual consultation in Bangalore by Shri MP Shastri.",
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
  potentialAction: {
    "@type": "CommunicateAction",
    name: "Book Vedic Astrology or Vastu Consultation",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/contact`,
      inLanguage: "en-IN",
    },
  },
};

const localBusinessSchema = {
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": LOCAL_BUSINESS_ID,
  name: "MP Shastri Astrology",
  alternateName: [
    "Shri MP Shastri Astrology",
    "MP Shastri Astrology Bengaluru",
    "MP Shastri Astrology Bangalore",
  ],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/opt/mp-shastri-astrology-960w.webp`,
  logo: `${SITE_URL}/images/opt/MPShastriLogo-192w.webp`,
  telephone: "+918073258799",
  email: "mpshastriastrology@gmail.com",
  priceRange: "$$",
  paymentAccepted: ["Cash", "Credit Card", "UPI"],
  currenciesAccepted: "INR",
  parentOrganization: { "@id": ORG_ID },
  founder: { "@id": PERSON_ID },
  employee: { "@id": PERSON_ID },
  hasMap: GOOGLE_BUSINESS_URL,
  address: OFFICE_ADDRESS,
  geo: {
    "@type": "GeoCoordinates",
    latitude: GEO_LAT,
    longitude: GEO_LNG,
  },
  containedInPlace: {
    "@type": "City",
    name: "Bengaluru",
    alternateName: "Bangalore",
    containedInPlace: {
      "@type": "State",
      name: "Karnataka",
      containedInPlace: { "@type": "Country", name: "India" },
    },
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "09:00",
    closes: "21:00",
  },
  areaServed: [
    { "@type": "Neighborhood", name: "Mahalakshmi Layout", containedInPlace: { "@type": "City", name: "Bengaluru" } },
    { "@type": "Neighborhood", name: "Rajajinagar", containedInPlace: { "@type": "City", name: "Bengaluru" } },
    { "@type": "Neighborhood", name: "Malleshwaram", containedInPlace: { "@type": "City", name: "Bengaluru" } },
    { "@type": "City", name: "Bengaluru", alternateName: "Bangalore" },
    { "@type": "AdministrativeArea", name: "Karnataka" },
    { "@type": "Country", name: "India" },
  ],
  knowsAbout: [
    "Vedic Astrology",
    "Vastu Shastra Consultation",
    "Face Reading",
    "Kundali Matching",
    "Numerology",
    "Spiritual Counseling",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Vedic Astrology & Vastu Consultations",
    itemListElement: [
      "/horoscope-reading",
      "/marriage-matching",
      "/career-astrology",
      "/vastu-consultation",
      "/numerology-consultation",
      "/astrologer-in-bangalore",
    ].map((servicePath, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: ROUTE_LABELS[servicePath],
          url: `${SITE_URL}${servicePath}`,
        },
      },
    })),
  },
};

const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Shri MP Shastri",
  jobTitle: "Vedic Astrologer & Vastu Consultant",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/opt/mp-shastri-astrology-960w.webp`,
  worksFor: { "@id": ORG_ID },
  address: localBusinessSchema.address,
  knowsAbout: localBusinessSchema.knowsAbout,
  sameAs: [GOOGLE_BUSINESS_URL, INSTAGRAM_URL],
};

export function buildFaqSchema(faqs, path) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(breadcrumbs) {
  const lastPath = breadcrumbs[breadcrumbs.length - 1].path;

  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${lastPath === "/" ? "/" : lastPath}#breadcrumb`,
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === "/" ? "/" : crumb.path}`,
    })),
  };
}

export function buildBreadcrumbs(path, label) {
  if (path === "/") {
    return [{ name: "Home", path: "/" }];
  }

  return [
    { name: "Home", path: "/" },
    { name: label || ROUTE_LABELS[path] || "Page", path },
  ];
}

export function buildWebPageSchema(path, title, description, { localGeo = false } = {}) {
  return {
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": localGeo ? LOCAL_BUSINESS_ID : ORG_ID },
    inLanguage: "en-IN",
  };
}

export function buildContactPageSchema(title, description) {
  return {
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#contactpage`,
    url: `${SITE_URL}/contact`,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": LOCAL_BUSINESS_ID },
    inLanguage: "en-IN",
  };
}

export function buildServiceSchema(path, title, description) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": LOCAL_BUSINESS_ID },
    areaServed: localBusinessSchema.areaServed,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}${path}`,
      servicePhone: "+918073258799",
      serviceLocation: { "@id": LOCAL_BUSINESS_ID },
    },
  };
}

export function buildHomeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema,
      websiteSchema,
      personSchema,
      localBusinessSchema,
      buildFaqSchema(HOME_FAQS, "/"),
      buildBreadcrumbSchema([{ name: "Home", path: "/" }]),
    ],
  };
}

const LOCAL_GEO_PATHS = new Set([
  "/",
  "/contact",
  "/astrology",
  "/vastu",
  "/vastu-expert",
  "/vastu-consultation",
  "/astrologer-in-bangalore",
  "/astrologer-in-india",
  "/online-astrologer",
  "/quora-consultation",
  "/numerology-consultation",
]);

export function buildPageSchema(path, label, { faqs, title, description } = {}) {
  const graph = [
    organizationSchema,
    websiteSchema,
    buildBreadcrumbSchema(buildBreadcrumbs(path, label)),
  ];

  if (LOCAL_GEO_PATHS.has(path)) {
    graph.push(personSchema, localBusinessSchema);
  }

  if (path === "/contact" && title && description) {
    graph.push(buildContactPageSchema(title, description));
  } else if (title && description) {
    graph.push(
      buildWebPageSchema(path, title, description, {
        localGeo: LOCAL_GEO_PATHS.has(path),
      })
    );
  }

  if (SERVICE_PATHS.has(path) && title && description) {
    graph.push(buildServiceSchema(path, title, description));
  }

  if (faqs?.length) {
    graph.push(buildFaqSchema(faqs, path));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
