import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import SEO from "../../components/SEO";
import SaintGeorgeBestSellers from "../../components/SaintGeorgeBestSellers";
import "../../styles/SaintGeorgePages.css";

const translations = {
  seo: {
    title: {
      ar: "الأكثر مبيعًا",
      en: "Best Sellers",
    },
    description: {
      ar: "اكتشف المنتجات الأكثر مبيعًا هذا الأسبوع في سوق سانت جورج",
      en: "Discover the best selling products this week at Saint George Market",
    },
  },
  bestSellersThisWeek: {
    en: "Best Sellers This Week",
    ar: "الأكثر مبيعًا هذا الأسبوع",
  },
};

const BestSellers = () => {
  const { language } = useLanguage();

  return (
    <>
      {/*  SEO */}
      <SEO
        title={translations.seo.title[language]}
        description={translations.seo.description[language]}
        url="/bestsellers"
        lang={language}
      />

      <section className="bestsellers-page SaintGeorgePages">
       

        <div className="container">
          {/* Title */}
          <h2 className="SaintGeorgePages-title">
            {translations.bestSellersThisWeek[language]}
          </h2>

          {/* Best Sellers Component */}
          <SaintGeorgeBestSellers />
        </div>
      </section>
    </>
  );
};

export default BestSellers;
