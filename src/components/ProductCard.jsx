import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { CgTrash, CgSync } from "react-icons/cg";
import "./styles/ProductCard.css";

const IMAGE_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const FALLBACK_IMAGE = "/images/default.png";

const ProductCard = ({ product, variant, isAdmin, onEdit, onDelete }) => {
  const { language } = useLanguage();

  const getImageUrl = (image) => {
    if (!image) return FALLBACK_IMAGE;

    let fixedImage = image.replace(/^\/+/, "");

    if (fixedImage.startsWith("uploads/productsee")) {
      fixedImage = fixedImage.replace("uploads/productsee", "uploads/products");
    }

    return fixedImage.startsWith("uploads/")
      ? `${IMAGE_BASE_URL}/${fixedImage}`
      : FALLBACK_IMAGE;
  };

  const badgeTextMap = {
    bestseller: language === "ar" ? "الأكثر مبيعًا" : "Best Seller",
    offer: language === "ar" ? "خصم" : "Discount",
    suggestion: language === "ar" ? "اقتراحات" : "Suggestions",
  };

  const badgeText = badgeTextMap[variant];

  const isOffer =
    variant === "offer" &&
    product.discount_price &&
    Number(product.discount_percentage) > 0;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-container">
          {badgeText && (
            <span className={`product-badge ${variant}`}>{badgeText}</span>
          )}

          <img
            src={getImageUrl(product.image)}
            alt={language === "ar" ? product.name_ar : product.name_en}
            className="product-image"
            onError={(e) => (e.target.src = FALLBACK_IMAGE)}
          />
        </div>

        <div className="product-info">
          <h3 className="product-name">
            {language === "ar" ? product.name_ar : product.name_en}
          </h3>

          <p className="product-category">
            {language === "ar"
              ? product.category?.name_ar
              : product.category?.name_en}
          </p>

          <div className="product-price">
            {isOffer ? (
              <div className="price">
                <h4 className="current-price discount">
                  {product.discount_price} $
                </h4>
                <h4 className="old-price">{product.price} $</h4>
              </div>
            ) : (
              <h4 className="current-price">{product.price} $</h4>
            )}
          </div>

          <button className="details-btn">
            {language === "ar" ? "التفاصيل" : "Details"}
          </button>

          {isAdmin && (
            <div className="admin-actions-card">
              <button
                className="admin-edit-card"
                onClick={(e) => {
                  e.preventDefault();
                  onEdit(product);
                }}
              >
               <CgSync />
              </button>

              <button
                className="admin-delete-card"
                onClick={(e) => {
                  e.preventDefault();
                  onDelete(product.id);
                }}
              >
               <CgTrash />
              </button>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

