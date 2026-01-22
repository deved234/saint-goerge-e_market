import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import SEO from "../../components/SEO";
import SaintGeorgeSuggestions from "../../components/SaintGeorgeSuggestions";
import "../../styles/SaintGeorgePages.css";

const translations = {
  seo: {
    title: { ar: "اقتراحات", en: "Suggestions" },
    description: {
      ar: "اكتشف اقتراحات المنتجات المميزة في سوق سانت جورج لتلبية احتياجاتك بسهولة.",
      en: "Discover highlighted product suggestions at Saint George Market to meet your needs easily.",
    },
  },
  pageTitle: { ar: "اقتراحات", en: "Suggestions" },
};

const Suggestions = () => {
  const { language } = useLanguage();

  return (
    <>
      {/* ================= SEO ================= */}
      <SEO
        title={translations.seo.title[language]}
        description={translations.seo.description[language]}
        url="/suggestions"
        lang={language}
      />

      <section className="suggestions-page SaintGeorgePages">
     

        <div className="container">
          {/* Title */}
          <h2 className="SaintGeorgePages-title">
            {translations.pageTitle[language]}
          </h2>

          {/* Suggestions Component */}
          <SaintGeorgeSuggestions />
        </div>
      </section>
    </>
  );
};

export default Suggestions;
