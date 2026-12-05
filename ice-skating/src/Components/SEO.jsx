import React from "react";
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://coachchantelle.app";
const SITE_NAME = "Coach Chantelle Ice Skating Lessons";
const OG_IMAGE = `${SITE_URL}/chantelle-ice-skating-lessons.jpg`;

const VIEW_METADATA = {
  main: {
    title: "Ice Skating Lessons & Coach in Slough | Chantelle",
    description:
      "Private ice skating lessons in Slough for beginners, children, adults and experienced skaters. Learn with skating coach Chantelle A'Court at Slough Ice Arena.",
  },
  bookingsPage: {
    title: "Book Ice Skating Lessons in Slough | Coach Chantelle",
    description:
      "Book private ice skating coaching at Slough Ice Arena. Lessons are available Friday and Sunday, starting from £30 for 30 minutes.",
  },
  gallery: {
    title: "Ice Skating Lessons Gallery | Coach Chantelle",
    description:
      "View ice skating coaching moments and skating inspiration from Coach Chantelle's lessons at Slough Ice Arena.",
  },
  FAQ: {
    title: "Ice Skating Lessons FAQ | Coach Chantelle Slough",
    description:
      "Find answers about ice skating lessons in Slough, what to wear, equipment hire, lesson structure, pricing and booking.",
  },
};

const FAQ_ENTRIES = [
  {
    question: "What should I wear or bring to an ice skating lesson?",
    answer:
      "Wear warm, flexible layers, long socks and gloves or mittens. Beginner skaters can hire skates at the arena; pads may help if you are learning for the first time.",
  },
  {
    question: "Can I have ice skating lessons if I have no prior experience?",
    answer:
      "Yes. No prior experience is necessary, and lessons can be tailored to complete beginners as well as improvers and experienced skaters.",
  },
  {
    question: "Are lessons suitable for all ages and experience levels?",
    answer:
      "Yes. Coaching is available for children and adults, from first-time skaters through to experienced skaters improving a skill or preparing for a certified level.",
  },
  {
    question: "How are ice skating lessons structured?",
    answer:
      "Lessons are tailored to the skater's goals and progress at their own pace. Coach Chantelle offers one-to-one coaching in Slough.",
  },
  {
    question: "How much do ice skating lessons cost?",
    answer:
      "Lessons cost £30 for 30 minutes or £50 for one hour. Additional ice time and skate hire are arranged separately through Slough Ice Arena.",
  },
  {
    question: "Do you accommodate group bookings?",
    answer:
      "Group booking requirements can be discussed directly by phone or email with Coach Chantelle.",
  },
];

function SEO({ currentView = "main" }) {
  const metadata = VIEW_METADATA[currentView] || VIEW_METADATA.main;

  const coach = {
    "@type": "Person",
    "@id": `${SITE_URL}/#coach`,
    name: "Chantelle A'Court",
    url: SITE_URL,
    image: OG_IMAGE,
    jobTitle: "Ice skating coach",
    knowsAbout: [
      "Ice skating lessons",
      "Beginner skating",
      "Private skating coaching",
      "Children's skating lessons",
      "Adult skating lessons",
      "Figure skating skills",
    ],
    description:
      "Experienced ice skating coach offering private lessons for all ages and abilities at Slough Ice Arena.",
    sameAs: [
      "https://www.instagram.com/chantelleacourt/?hl=en-gb",
      "https://www.facebook.com/chantelle.acourt1",
    ],
  };

  const service = {
    "@type": "SportsActivityLocation",
    "@id": `${SITE_URL}/#location`,
    name: "Slough Ice Arena",
    description:
      "Ice skating coaching with private lessons for beginners, children, adults and experienced skaters.",
    image: OG_IMAGE,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Montem Lane",
      addressLocality: "Slough",
      addressRegion: "Berkshire",
      postalCode: "SL1 2QG",
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 51.51069093183828,
      longitude: -0.6091409746804808,
    },
    areaServed: [
      { "@type": "City", name: "Slough" },
      { "@type": "AdministrativeArea", name: "West London" },
      { "@type": "AdministrativeArea", name: "Berkshire" },
    ],
    employee: { "@id": `${SITE_URL}/#coach` },
  };

  const offer = {
    "@type": "Offer",
    url: `${SITE_URL}/#bookings`,
    name: "Private ice skating lesson in Slough",
    priceCurrency: "GBP",
    price: "30",
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "Service",
      name: "Private ice skating lesson",
      description:
        "A 30-minute private ice skating lesson for beginners, improvers or experienced skaters.",
      provider: { "@id": `${SITE_URL}/#coach` },
      areaServed: { "@type": "City", name: "Slough" },
    },
  };

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE_URL}/#coach` },
    },
    coach,
    service,
    offer,
  ];

  if (currentView === "FAQ") {
    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      inLanguage: "en-GB",
      mainEntity: FAQ_ENTRIES.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <Helmet>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="googlebot" content="index, follow, max-image-preview:large" />
      <meta name="author" content="Chantelle A'Court" />
      <meta name="geo.region" content="GB-SLG" />
      <meta name="geo.placename" content="Slough, Berkshire" />
      <meta name="geo.position" content="51.510691;-0.609141" />
      <meta name="ICBM" content="51.510691, -0.609141" />
      <link rel="canonical" href={SITE_URL} />

      <meta property="og:locale" content="en_GB" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:secure_url" content={OG_IMAGE} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:alt" content="Coach Chantelle ice skating lessons" />
      <meta property="og:url" content={SITE_URL} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:image:alt" content="Coach Chantelle ice skating lessons" />

      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
}

export default SEO;
