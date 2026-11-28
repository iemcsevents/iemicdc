export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "IEM-ICDC 2027: 5th International Conference on Computational Intelligence, Data Science and Cloud Computing",
    "description": "International Conference on Computational Intelligence, Data Science and Cloud Computing organized by the Institute of Engineering & Management in Kolkata, India.",
    "startDate": "2027-03-17",
    "endDate": "2027-03-19",
    "eventStatus": "https://schema.org/EventScheduled",
    "location": {
      "@type": "Place",
      "name": "Kolkata, India",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kolkata",
        "addressRegion": "West Bengal",
        "addressCountry": "IN"
      }
    },
    "organizer": {
      "@type": "Organization",
      "name": "Institute of Engineering & Management, Kolkata",
      "url": "https://iem.edu.in",
      "logo": "https://www.iemicdc.org/images/iem-logo.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 9674032480",
        "contactType": "Conference Registration",
        "email": "icdc@iem.edu.in"
      }
    },
    "about": [
      {
        "@type": "Thing",
        "name": "Computational Intelligence"
      },
      {
        "@type": "Thing", 
        "name": "Data Science"
      },
      {
        "@type": "Thing",
        "name": "Cloud Computing"
      },
      {
        "@type": "Thing",
        "name": "Artificial Intelligence"
      },
      {
        "@type": "Thing",
        "name": "Machine Learning"
      }
    ],
    "audience": {
      "@type": "Audience",
      "audienceType": "Researchers, Academics, Industry Professionals, Students"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.iemicdc.org"
    },
    "image": [
      "https://www.iemicdc.org/images/iem-icdc-2027-preview.jpg",
      "https://www.iemicdc.org/images/venue.jpg"
    ],
    "url": "https://www.iemicdc.org",
    "sameAs": [
      "https://iem.edu.in",
      "https://facebook.com/iemkolkata",
      "https://twitter.com/iemkolkata",
      "https://linkedin.com/school/institute-of-engineering-&-management/"
    ]
  }

  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Institute of Engineering & Management, Kolkata",
    "alternateName": "IEM Kolkata",
    "url": "https://iem.edu.in",
    "logo": "https://www.iemicdc.org/images/iem-logo.png",
    "foundingDate": "1989",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Salt Lake Electronics Complex, Sector V",
      "addressLocality": "Kolkata",
      "addressRegion": "West Bengal",
      "postalCode": "700091",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91 9674032480",
      "contactType": "General Information",
      "areaServed": "IN",
      "availableLanguage": ["English", "Bengali", "Hindi"]
    },
    "sameAs": [
      "https://facebook.com/iemkolkata",
      "https://twitter.com/iemkolkata",
      "https://linkedin.com/school/institute-of-engineering-&-management/"
    ]
  }

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "IEM-ICDC 2027",
    "alternateName": "IEM-ICDC",
    "url": "https://www.iemicdc.org/"
  }

  return (
    <>
      <script
        id="event-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <script
        id="organization-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationData).replace(/</g, "\\u003c"),
        }}
      />
      <script
        id="website-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  )
}
