import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import SEO from "../../components/SEO";
import AllCategories from "../../components/AllCategories";
import "../../styles/SaintGeorgePages.css";

const translations = {
  seo: {
    title: {
      ar: "جميع الأقسام",
      en: "All Categories",
    },
    description: {
      ar: "تصفح جميع أقسام المنتجات في سوق سانت جورج واختر ما يناسبك",
      en: "Browse all product categories at Saint George Market",
    },
  },
  pageTitle: {
    ar: "كل الأقسام",
    en: "All Categories",
  },
};

const Categories = () => {
  const { language } = useLanguage();

  return (
    <>
      {/*  SEO */}
      <SEO
        title={translations.seo.title[language]}
        description={translations.seo.description[language]}
        url="/category"
        lang={language}
      />

      <div className="All-categories-page SaintGeorgePages">
        

        <div className="container">
          <h2 className="SaintGeorgePages-title">
            {translations.pageTitle[language]}
          </h2>

          <AllCategories />
        </div>
      </div>
    </>
  );
};

export default Categories;
