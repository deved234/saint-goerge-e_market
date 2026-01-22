import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategoryProducts } from "../../store/features/categoryProductsSlice";
import { useLanguage } from "../../contexts/LanguageContext";
import SEO from "../../components/SEO";
import ProductCard from "../../components/ProductCard";
import ProductCardSkeleton from "../../components/Skeleton/ProductCardSkeleton";
import "./styles/CategoryProducts.css";

const CategoryProducts = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { language } = useLanguage();

  const { loading, category, products } = useSelector(
    (state) => state.categoryProducts
  );

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    dispatch(fetchCategoryProducts(id));
  }, [dispatch, id]);

  /* ================= FILTER LOGIC ================= */
  const filteredProducts = products.filter((product) => {
    switch (filter) {
      case "discount":
        return product.discount_price && Number(product.discount_percentage) > 0;

      case "bestseller":
        return product.best_seller === true;

      case "suggestion":
        return product.suggested_products === true;

      case "newest": {
        const created = new Date(product.created_at);
        const last30Days = new Date();
        last30Days.setDate(last30Days.getDate() - 30);
        return created >= last30Days;
      }

      default:
        return true;
    }
  });

  /* ================= VARIANT HANDLER ================= */
  const getVariant = (product) => {
    if (product.discount_price && Number(product.discount_percentage) > 0)
      return "offer";
    if (product.best_seller) return "bestseller";
    if (product.suggested_products) return "suggestion";
    return null;
  };

  return (
    <>
      {/* ================= SEO ================= */}
      <SEO
        title={
          category
            ? language === "ar"
              ? category.name_ar
              : category.name_en
            : language === "ar"
            ? "منتجات القسم"
            : "Category Products"
        }
        description={
          category
            ? language === "ar"
              ? `تصفح جميع المنتجات ضمن قسم ${category.name_ar} في سوق سانت جورج`
              : `Browse all products under ${category.name_en} category at Saint George Market`
            : language === "ar"
            ? "تصفح منتجات الأقسام في سوق سانت جورج"
            : "Browse category products at Saint George Market"
        }
        url={`/category/${id}`}
        lang={language}
      />

      <section
        className="category-products-page"
        style={{
          direction: language === "ar" ? "rtl" : "ltr",
          textAlign: language === "ar" ? "right" : "left",
        }}
      >
       

        <div className="category-product-page">
          {category && (
            <h2 className="category-products-title">
              {language === "ar" ? category.name_ar : category.name_en}
            </h2>
          )}

          {/* ================= FILTER BUTTONS ================= */}
          <div className="filters-row">
            {[
              { key: "all", ar: "الكل", en: "All" },
              { key: "discount", ar: "خصومات", en: "Discount" },
              { key: "bestseller", ar: "الأكثر مبيعًا", en: "Best Seller" },
              { key: "suggestion", ar: "اقتراحات", en: "Suggestions" },
            ].map((btn) => (
              <button
                key={btn.key}
                className={`filter-btn ${filter === btn.key ? "active" : ""}`}
                onClick={() => setFilter(btn.key)}
                disabled={loading}
              >
                {language === "ar" ? btn.ar : btn.en}
              </button>
            ))}
          </div>

          {/* ================= PRODUCTS GRID ================= */}
          <div className="products-grid user-grid">
            {/* Skeleton */}
            {loading &&
              Array.from({ length: 9 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}

            {/* Products */}
            {!loading &&
              filteredProducts.length > 0 &&
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant={getVariant(product)}
                />
              ))}

            {/* Empty */}
            {!loading && filteredProducts.length === 0 && (
              <p className="no-products">
                {language === "ar" ? "لا يوجد منتجات" : "No products available"}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoryProducts;
