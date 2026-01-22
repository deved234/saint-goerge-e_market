import React, { useState, useCallback, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { useLanguage } from "../contexts/LanguageContext";
import { useToast } from "../contexts/ToastContext";

import { fetchNavbarCategories } from "../store/features/navbarCategoriesSlice";
import {
  fetchNavbarProducts,
  setSelectedCategory,
  setSearchQuery as setReduxSearchQuery,
} from "../store/features/navbarProductsSlice";

import { ChevronDown, ChevronUp, Search } from "lucide-react";

import logo from "../assets/photos/logo.png";
import "./styles/SaintGeorgeHeader.css";

const translations = {
  homepage: { en: "Home", ar: "الصفحة الرئيسية" },
  categories: { en: "Categories", ar: "الاقسام" },
  contact: { en: "Contact", ar: "تواصل معنا" },
  search: { en: "Search...", ar: "ابحث هنا..." },
  searchEmpty: { en: "Please enter a search term", ar: "يرجى إدخال كلمة البحث" },
  searchSuccess: { en: "Search completed successfully!", ar: "تم البحث بنجاح!" },
  languageEN: { en: "English", ar: "English" },
  languageAR: { en: "العربية", ar: "العربية" },
};

const SaintGeorgeHeader = React.memo(() => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { language, setLanguage } = useLanguage();
  const { showSuccess, showError } = useToast();

  const { categories } = useSelector((state) => state.navbarCategories);

  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  /* ==================== Fetch APIs ==================== */
  useEffect(() => {
    dispatch(fetchNavbarCategories());
    dispatch(fetchNavbarProducts());
  }, [dispatch]);

  /* ==================== Dropdown handlers ==================== */
  const toggleCategories = useCallback(() => {
    setIsCategoriesOpen((prev) => !prev);
  }, []);

  const closeAllDropdowns = useCallback(() => {
    setIsCategoriesOpen(false);
  }, []);

  /* ==================== Close on outside click ==================== */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isCategoriesOpen &&
        !event.target.closest(".categories-nav-item") &&
        !event.target.closest(".categories-dropdown")
      ) {
        setIsCategoriesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isCategoriesOpen]);

  /* ==================== Search ==================== */
  const handleSearch = useCallback(
    (e) => {
      e.preventDefault();

      if (!searchQuery.trim()) {
        showError(translations.searchEmpty[language]);
        return;
      }

      dispatch(setReduxSearchQuery(searchQuery));
      navigate("/products");

      showSuccess(translations.searchSuccess[language]);

      setSearchQuery("");
      closeAllDropdowns();
    },
    [searchQuery, dispatch, navigate, language, showError, showSuccess, closeAllDropdowns]
  );

  /* ==================== Render ==================== */
  return (
    <div className="saint-george-header">
      {/* ================= Top Bar ================= */}
      <div className="header-top">
        <div className="container">
          <div className="top-content">
            {/* Language Selector */}
            <div className="language-selector-container">
              <button
                className="lang-btn-header"
                onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
              >
                {language === "ar"
                  ? translations.languageEN[language]
                  : translations.languageAR[language]}
              </button>
            </div>

            {/* Logo */}
            <div className="logo-section">
              <Link to="/" className="logo-link" onClick={closeAllDropdowns}>
                <div className="logo-container">
                  <img
                    src={logo}
                    alt="Saint George Market Logo"
                    className="header-logo-image"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Main Header ================= */}
      <div className="header-main">
        <div className="container">
          <div className="main-content">
            {/* Navigation */}
            <div className="main-nav">
              {/* Home */}
              <Link
                to="/"
                className={`nav-text ${location.pathname === "/" ? "active" : ""}`}
                onClick={closeAllDropdowns}
              >
                {translations.homepage[language]}
              </Link>

              {/* Categories */}
              <div
                className="nav-item categories-nav-item"
                onClick={toggleCategories}
              >
                <span>{translations.categories[language]}</span>
                {isCategoriesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}

                {/* Categories Dropdown */}
                {isCategoriesOpen && (
                  <div className="categories-dropdown">
                    {categories.map((category) => (
                      <Link
                        key={category.id}
                        to={`/category/${category.id}`}
                        className="category-dropdown-link"
                        onClick={() => {
                          dispatch(setSelectedCategory(category.id));
                          closeAllDropdowns();
                        }}
                      >
                        {language === "ar" ? category.name_ar : category.name_en}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Contact */}
              <Link
                to="/contact"
                className="nav-text"
                onClick={closeAllDropdowns}
              >
                {translations.contact[language]}
              </Link>
            </div>

            {/* Search */}
            <div className="search-section">
              <form className="search-form" onSubmit={handleSearch}>
                <div className="search-box">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={translations.search[language]}
                    className="search-input"
                  />
                  <Search size={18} className="search-icon" />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

SaintGeorgeHeader.displayName = "SaintGeorgeHeader";
export default SaintGeorgeHeader;
