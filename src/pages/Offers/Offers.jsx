import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import SEO from "../../components/SEO";

import SaintGeorgeOffers from "../../components/SaintGeorgeOffers";
import "../../styles/SaintGeorgePages.css";

const translations = {
  seo: {
    title: {
      ar: "العروض",
      en: "Offers",
    },
    description: {
      ar: "تصفح جميع العروض والخصومات المميزة على منتجات سوق سانت جورج",
      en: "Browse all special offers and discounts on products at Saint George Market",
    },
  },
  pageTitle: {
    ar: "العروض",
    en: "Offers",
  },
};

const Offers = () => {
  const { language } = useLanguage();

  return (
    <>
      {/* ================= SEO ================= */}
      <SEO
        title={translations.seo.title[language]}
        description={translations.seo.description[language]}
        url="/offers"
        lang={language}
      />

      <div className="offers-page SaintGeorgePages">
        

        <div className="container">
          {/* Header Section */}
          <h2 className="SaintGeorgePages-title">
            {translations.pageTitle[language]}
          </h2>

          <SaintGeorgeOffers />
        </div>
      </div>
    </>
  );
};

export default Offers;
