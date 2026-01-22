import "./styles/ProductCardSkeleton.css";

const ProductCardSkeleton = () => {
  return (
    <div className="product-card skeleton">
      <div className="product-link">
        <div className="product-image-container">
          <div className="skeleton-image"></div>
        </div>

        <div className="product-info">
          <div className="skeleton-line title"></div>
          <div className="skeleton-line category"></div>

          <div className="product-price">
            <div className="skeleton-line price"></div>
          </div>

          <div className="skeleton-button"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
