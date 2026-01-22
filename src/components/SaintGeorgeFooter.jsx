import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { FiMail } from "react-icons/fi";
import { FaFacebookF } from "react-icons/fa";
import logo from "../assets/photos/logo.png";
import "./styles/SaintGeorgeFooter.css";

const translations = {
  copyright: {
    en: "Saint George Market,All rights reserved.| ",
    ar: "سوق سانت جورج,جميع الحقوق محفوظة.",
  },
  Developers: {
    en: " Developers :ENG.Abanoub Emad & ENG.Beshoy Mokhlis ",
    ar: "المطورين : م/ ابانوب عماد & م/ بيشوي مخلص",
  },
  main: {
    en: "Main",
    ar: "الرئيسية",
  },
  homepage: {
    en: "Home",
    ar: "الصفحة الرئيسية",
  },
  allCategories: {
    en: "All Categories",
    ar: "جميع الاقسام",
  },
  offers: {
    en: "Offers",
    ar: "العروض",
  },
  suggestions: {
    en: "Suggestions",
    ar: "اقتراحات",
  },
  bestSellers: {
    en: "Best Sellers",
    ar: "الأكثر مبيعًا",
  },
  products: {
    en: "Products",
    ar: "المنتجات",
  },
  contactUs: {
    en: "Contact Us",
    ar: "تواصل معنا",
  },
  aboutUs: {
    en: "About Us",
    ar: "من نحن",
  },
  location: {
    en: "Location",
    ar: "الموقع",
  },
  workingHoursFooter: {
    en: "Working Hours",
    ar: "ساعات العمل",
  },
  contacts: {
    en: "Contacts",
    ar: "جهات الاتصال",
  },
  privacyPolicy: {
    en: "Privacy Policy",
    ar: "سياسة الخصوصية",
  },
};

const SaintGeorgeFooter = () => {
  const { language } = useLanguage();

  return (
    <footer className="saint-george-footer">
      <div className="container footer-grid">
        {/* ===== Left ===== */}
        <div className="footer-left">
          <img src={logo} alt="Saint George Market" className="footer-logo" />

          <div className="footer-social">
            <a href="mailto:Samehna02@hotmail.com" aria-label="Email">
              <FiMail />
            </a>
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
          </div>

          <p className="footer-copy">
            © 2025 {translations.copyright[language]}
          </p>
          <p className="footer-copy">
             {translations.Developers[language]}
          </p>
        </div>

        {/* ===== Center ===== */}
        <div className="footer-column">
          <h4>{translations.main[language]}</h4>
          <Link to="/">{translations.homepage[language]}</Link>
          <Link to="/category">{translations.allCategories[language]}</Link>
          <Link to="/offers">{translations.offers[language]}</Link>
          <Link to="/suggestions">{translations.suggestions[language]}</Link>
          <Link to="/bestsellers">{translations.bestSellers[language]}</Link>
          <Link to="/products">{translations.products[language]}</Link>
        </div>

        {/* ===== Right ===== */}
        <div className="footer-column">
          <h4>{translations.contactUs[language]}</h4>
          <Link to="/contact?tab=about">{translations.aboutUs[language]}</Link>
          <Link to="/contact?tab=location">
            {translations.location[language]}
          </Link>
          <Link to="/contact?tab=contacts">
            {translations.contacts[language]}
          </Link>
          <Link to="/contact?tab=privacy">
            {translations.privacyPolicy[language]}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default SaintGeorgeFooter;
