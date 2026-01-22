import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useLanguage } from "../../contexts/LanguageContext";
import SaintGeorgeProducts from "../../components/SaintGeorgeProducts";
import { fetchNavbarProducts } from "../../store/features/navbarProductsSlice";
import SEO from "../../components/SEO";
import "../../styles/SaintGeorgePages.css";

const translations = {
  seo: {
    title: { ar: "المنتجات", en: "Products" },
    description: {
      ar: "تصفح جميع المنتجات المتاحة في سوق سانت جورج، بما في ذلك العروض والمنتجات الأكثر مبيعًا والاقتراحات.",
      en: "Browse all available products at Saint George Market, including offers, best sellers, and suggestions.",
    },
  },
  pageTitle: { ar: "المنتجات", en: "Products" },
  filterButtons: [
    { key: "all", en: "All", ar: "الكل" },
    { key: "discount", en: "Discount", ar: "خصومات" },
    { key: "bestseller", en: "Best Seller", ar: "الأكثر مبيعًا" },
    { key: "suggestion", en: "Suggestions", ar: "اقتراحات" },
  ],
};

const Products = () => {
  const { language } = useLanguage();
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    dispatch(fetchNavbarProducts());
  }, [dispatch]);

  // ================= FILTER LOGIC =================
  const filteredProducts = products.filter((product) => {
    switch (filter) {
      case "discount":
        return product.discount_price && Number(product.discount_percentage) > 0;
      case "bestseller":
        return product.best_seller === true;
      case "suggestion":
        return product.suggested_products === true;
      default:
        return true;
    }
  });

  return (
    <>
      {/* ================= SEO ================= */}
      <SEO
        title={translations.seo.title[language]}
        description={translations.seo.description[language]}
        url="/products"
        lang={language}
      />

      <section
        className="products-page SaintGeorgePages"
        style={{
          direction: language === "ar" ? "rtl" : "ltr",
          textAlign: language === "ar" ? "right" : "left",
        }}
      >
       

        <div className="container">
          {/* Page Title */}
          <h2 className="SaintGeorgePages-title">
            {translations.pageTitle[language]}
          </h2>

          {/* ================= FILTER BUTTONS ================= */}
          <div className="filters-row">
            {translations.filterButtons.map((btn) => (
              <button
                key={btn.key}
                className={`filter-btn ${filter === btn.key ? "active" : ""}`}
                onClick={() => setFilter(btn.key)}
                disabled={loading}
              >
                {btn[language]}
              </button>
            ))}
          </div>

          {/* ================= PRODUCTS GRID ================= */}
          <SaintGeorgeProducts products={filteredProducts} loading={loading} />
        </div>
      </section>
    </>
  );
};

export default Products;
