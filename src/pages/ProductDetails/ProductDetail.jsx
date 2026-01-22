import  { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../../store/features/productDetailsSlice";
import { useLanguage } from "../../contexts/LanguageContext";
import SEO from "../../components/SEO";

import ProductDetailsSkeleton from "../../components/Skeleton/ProductDetailsSkeleton";

import "./styles/ProductDetail.css";

/* ========= IMAGE HELPER ========= */
const getImageUrl = (imagePath) => {
  if (!imagePath) return "/images/default.png";
  if (imagePath.startsWith("http")) return imagePath;

  return `${import.meta.env.VITE_API_BASE_URL}/${imagePath.replace(/^\/+/, "")}`;
};

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { language } = useLanguage();

  const { products, loading, error } = useSelector(
    (state) => state.productDetails
  );

  const cached = localStorage.getItem(`product-${id}`);
  const cachedData = cached ? JSON.parse(cached) : null;

  const product = products[id]?.data || cachedData?.data;
  const isLoading = loading[id];
  const hasError = error[id];

  useEffect(() => {
    const now = Date.now();

    if (!cachedData || !cachedData.lastFetched || now - cachedData.lastFetched > 5 * 60 * 1000) {
      dispatch(fetchProduct(id));
    }
  }, [dispatch, id]);

  if (isLoading && !product) return <ProductDetailsSkeleton />;

  if (hasError && !product) return <p className="error">Failed to load product</p>;
  if (!product) return <p className="loading">No product found.</p>;

  /* ================= SEO DATA ================= */
  const seoTitle = language === "ar" ? product.name_ar : product.name_en;
  const seoDescription = language === "ar" ? product.description_ar : product.description_en;
  const seoImage = getImageUrl(product.image);
  const seoUrl = `/product/${id}`;
  const seoPrice = product.discount_price || product.price;

  return (
    <>
      {/* ================= SEO ================= */}
      <SEO
        title={seoTitle}
        description={seoDescription}
        url={seoUrl}
        image={seoImage}
        lang={language}
        type="product"
      />

      {/* ================= Product Structured Data ================= */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "name": seoTitle,
          "image": [seoImage],
          "description": seoDescription,
          "sku": product.sku || `product-${id}`,
          "offers": {
            "@type": "Offer",
            "url": `${window.location.origin}${seoUrl}`,
            "priceCurrency": "USD",
            "price": seoPrice,
            "availability": product.quantity > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
          }
        })}
      </script>

      <section
        className="product-details-section"
        dir={language === "ar" ? "rtl" : "ltr"}
      >
        

        <div className="container">
          <div className="product-details-card">
            {/* -------- PRODUCT IMAGE -------- */}
            <div className="product-gallery">
              <img
                src={seoImage}
                alt={seoTitle}
                className="gallery-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/images/default.png";
                }}
              />
            </div>

            {/* -------- PRODUCT INFO -------- */}
            <div className="product-details-info">
              <h2 className="product-title">{seoTitle}</h2>

              <p className="product-desc">{seoDescription}</p>

              <div className="product-price-box">
                {product.discount_price ? (
                  <div className="discount_price_details">
                    <div className="price_details">
                      <p className="old-price_details">{product.price} $</p>
                      <p className="new-price_details">{product.discount_price} $</p>
                    </div>
                    <span className="discount-badge">
                      {language === "ar" ? (
                        <>
                          <span className="badge-text">وفر</span>
                          <span className="badge-value">{product.discount_percentage}%</span>
                        </>
                      ) : (
                        <>
                          <span className="badge-text">Save</span>
                          <span className="badge-value">{product.discount_percentage}%</span>
                        </>
                      )}
                    </span>
                  </div>
                ) : (
                  <p className="new-price_det">{product.price} $</p>
                )}
              </div>

              <p className="product-quantity_details">
                {language === "ar" ? (
                  <>
                    <span className="qty-text_details">المتاح</span>
                    <span className="qty-value_details">{product.quantity} :</span>
                    <span className="qty-unit">قطعة</span>
                  </>
                ) : (
                  <>
                    <span className="qty-text_details">Available</span>
                    <span className="qty-value_details">{product.quantity} :</span>
                    <span className="qty-unit_details">items</span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetails;
