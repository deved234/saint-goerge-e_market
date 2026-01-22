import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
import SEO from "../../components/SEO";

import "./styles/Home.css";

import SaintGeorgeHero from "./components/SaintGeorgeHero";
import AllCategories from "../../components/AllCategories";
import SaintGeorgeOffers from "../../components/SaintGeorgeOffers";
import SaintGeorgeBestSellers from "../../components/SaintGeorgeBestSellers";
import SaintGeorgeSuggestions from "../../components/SaintGeorgeSuggestions";

const translations = {
  seo: {
    title: {
      ar: "الرئيسية",
      en: "Home",
    },
    description: {
      ar: "تسوق أفضل المنتجات الغذائية الطازجة والعروض المميزة من سوق سانت جورج",
      en: "Shop fresh groceries, best offers and top products from Saint George Market",
    },
  },
  allCategories: { en: "All Categories", ar: "جميع الأقسام" },
  viewAll: { en: "View All", ar: "عرض الكل" },
  offers: { en: "Offers", ar: "العروض" },
  bestSellersThisWeek: {
    en: "Best Sellers This Week",
    ar: "الأكثر مبيعًا هذا الأسبوع",
  },
  suggestions: { en: "Suggestions", ar: "اقتراحات" },
};

const Home = () => {
  const { language } = useLanguage();

  const directionStyle = {
    flexDirection: language === "en" ? "row-reverse" : "row",
  };

  return (
    <>
      {/*  SEO */}
      <SEO
        title={translations.seo.title[language]}
        description={translations.seo.description[language]}
        url="/"
        lang={language}
      />

      <section className="home">
        <SaintGeorgeHero />

        <div className="container">

          {/* ====================== Categories ====================== */}
          <div className="container_home">
            <div
              className={`section-header ${
                language === "en" ? "row-ltr" : "row-rtl"
              }`}
            >
              <h2 className="circle-title-bordered">
                {translations.allCategories[language]}
              </h2>

              <Link to="/category" className="see-all-link">
                {translations.viewAll[language]}
              </Link>
            </div>

            <AllCategories limit={10} />
          </div>

          {/* ====================== Offers ====================== */}
          <div className="container_home">
            <div className="section-header" style={directionStyle}>
              <h2 className="section-title-home">
                {translations.offers[language]}
              </h2>
              <Link to="/offers" className="see-all-link">
                {translations.viewAll[language]}
              </Link>
            </div>

            <SaintGeorgeOffers limit={4} />
          </div>

          {/* ====================== Best Sellers ====================== */}
          <div className="container_home">
            <div className="section-header" style={directionStyle}>
              <h2 className="section-title-home">
                {translations.bestSellersThisWeek[language]}
              </h2>
              <Link to="/bestsellers" className="see-all-link">
                {translations.viewAll[language]}
              </Link>
            </div>

            <SaintGeorgeBestSellers limit={4} />
          </div>

          {/* ====================== Suggestions ====================== */}
          <div className="container_home">
            <div className="section-header" style={directionStyle}>
              <h2 className="section-title-home">
                {translations.suggestions[language]}
              </h2>
              <Link to="/suggestions" className="see-all-link">
                {translations.viewAll[language]}
              </Link>
            </div>

            <SaintGeorgeSuggestions limit={4} />
          </div>

        </div>
      </section>
    </>
  );
};

export default Home;
