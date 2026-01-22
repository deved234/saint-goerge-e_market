import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import SEO from "../../components/SEO";
import "./styles/Contact.css";
import { fetchContact } from "../../store/features/contactSlice";
import { useLanguage } from "../../contexts/LanguageContext";

import AboutUs from "./components/AboutUs";
import LocationHours from "./components/LocationHours";
import Contacts from "./components/Contacts";
import PrivacyPolicy from "./components/PrivacyPolicy";
import SectionSkeleton from "../../components/Skeleton/SectionSkeleton";

const translations = {
  seo: {
    title: {
      ar: "تواصل معنا",
      en: "Contact Us",
    },
    description: {
      ar: "تواصل مع سوق سانت جورج لأي استفسار، معرفة الموقع، ساعات العمل أو سياسة الخصوصية",
      en: "Get in touch with Saint George Market for inquiries, location, hours, or privacy policy",
    },
  },
};

const Contact = () => {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state.contact);
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("all");
  const location = useLocation();

  useEffect(() => {
    dispatch(fetchContact());
  }, [dispatch]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabFromUrl = params.get("tab");

    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [location.search]);

  return (
    <>
      {/* ================= SEO ================= */}
      <SEO
        title={translations.seo.title[language]}
        description={translations.seo.description[language]}
        url="/contact"
        lang={language}
      />

      <section
        className={`contact-page ${
          language === "ar" ? "rtl-contact-page" : "ltr-contact-page"
        }`}
      >
       

        <div className="contact-content">
          <div className="container">
            {/* Tabs */}
            <div className="tabs">
              {[
                { key: "all", ar: "الكل", en: "All" },
                { key: "about", ar: "من نحن", en: "About Us" },
                {
                  key: "location",
                  ar: "الموقع وساعات العمل",
                  en: "Location & Hours",
                },
                { key: "contacts", ar: "وسائل التواصل", en: "Contacts" },
                { key: "privacy", ar: "سياسة الخصوصية", en: "Privacy Policy" },
              ].map((btn) => (
                <button
                  key={btn.key}
                  className={activeTab === btn.key ? "active" : ""}
                  onClick={() => setActiveTab(btn.key)}
                  disabled={loading}
                >
                  {language === "ar" ? btn.ar : btn.en}
                </button>
              ))}
            </div>

            {/* Sections */}
            {(activeTab === "all" || activeTab === "about") &&
              (loading ? (
                <SectionSkeleton lines={3} rowCount={2} />
              ) : (
                <AboutUs />
              ))}
            {(activeTab === "all" || activeTab === "location") &&
              (loading ? (
                <SectionSkeleton lines={2} rowCount={2} />
              ) : (
                <LocationHours />
              ))}
            {(activeTab === "all" || activeTab === "contacts") &&
              (loading ? (
                <SectionSkeleton lines={2} rowCount={2} />
              ) : (
                <Contacts />
              ))}
            {(activeTab === "all" || activeTab === "privacy") &&
              (loading ? (
                <SectionSkeleton lines={3} rowCount={1} />
              ) : (
                <PrivacyPolicy />
              ))}

            {error && <p className="error">Error loading contact data</p>}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
