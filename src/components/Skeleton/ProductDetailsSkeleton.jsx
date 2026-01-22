import "./styles/ProductDetailsSkeleton.css";
const ProductDetailsSkeleton = () => {
  return (
    <section className="product-details-section">
      <div className="container">
        <div className="product-details-card skeleton-card">
          
          {/* Image Skeleton */}
          <div className="product-gallery">
            <div className="ProductDetailsSkeleton details-skeleton-image"></div>
          </div>

          {/* Info Skeleton */}
          <div className="product-details-info">
            <div className="ProductDetailsSkeleton details-skeleton-title"></div>
            <div className="ProductDetailsSkeleton details-skeleton-text"></div>
            <div className="ProductDetailsSkeleton details-skeleton-text short"></div>

            <div className="product-price-box">
              <div className="ProductDetailsSkeleton details-skeleton-price"></div>
            </div>

            <div className="ProductDetailsSkeleton details-skeleton-qty"></div>
          </div>

        </div>
      </div>
    </section>
  );
};
export default ProductDetailsSkeleton;
