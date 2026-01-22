import React from "react";
import { Helmet } from "react-helmet-async";


const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = "website",
  lang = "ar",
}) => {
  const siteName = "Saint George Market";
  const siteUrl = "https://saintgeorgemarketplace.com";

  const defaultTitle = "سوق سانت جورج - Saint George Market";
  const defaultDescription =
    "Saint George Market - أفضل متجر للبقالة والأطعمة الطازجة عالية الجودة";
  const defaultKeywords =
    "متجر, بقالة, طعام طازج, سوق سانت جورج, Saint George Market";
  const defaultImage = `${siteUrl}/Saint George Market.png`;

  const seoTitle = title ? `${title} | ${siteName}` : defaultTitle;
  const seoDescription = description || defaultDescription;
  const seoKeywords = keywords || defaultKeywords;
  const seoImage = image || defaultImage;
  const seoUrl = url ? `${siteUrl}${url}` : siteUrl;

  return (
    <Helmet
      htmlAttributes={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
      }}
    >
      {/* Basic Meta */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      <meta name="robots" content="index, follow" />

      {/* Canonical */}
      <link rel="canonical" href={seoUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta
        property="og:locale"
        content={lang === "ar" ? "ar_EG" : "en_US"}
      />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />

      {/* Hreflang */}
      <link rel="alternate" hrefLang="ar" href={seoUrl} />
      <link rel="alternate" hrefLang="en" href={`${seoUrl}?lang=en`} />
      <link rel="alternate" hrefLang="x-default" href={seoUrl} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteName,
          url: siteUrl,
          logo: `${siteUrl}/Saint George Market.png`,
          description: seoDescription,
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+1 (615) 3600096",
            contactType: "customer service",
          },
          address: {
            "@type": "PostalAddress",
            addressCountry: "Murfreesboro pike Antioch TN 37013 2706 ",
          },
          sameAs: [
            "https://facebook.com/saintgeorgemarket",
            "https://instagram.com/saintgeorgemarket",
          ],
        })}
      </script>
    </Helmet>
  );
};

export default SEO;
