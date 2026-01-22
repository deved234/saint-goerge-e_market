import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNavbarProducts } from "../store/features/navbarProductsSlice";
import { selectSuggestedProducts } from "../store/Selectors/productsSelectors";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./Skeleton/ProductCardSkeleton";
import "./styles/products-grid.css";

const SaintGeorgeSuggestions = ({ limit = null }) => {
  const dispatch = useDispatch();

  const products = useSelector(selectSuggestedProducts);
  const { loading, error, products: allProducts } = useSelector(
    (state) => state.products
  );

  /* =====================
     FETCH ONCE
  ===================== */
  useEffect(() => {
    if (!allProducts || allProducts.length === 0) {
      dispatch(fetchNavbarProducts());
    }
  }, [dispatch, allProducts]);

  /* =====================
     DISPLAYED DATA
  ===================== */
  const displayedProducts = limit
    ? products.slice(0, limit)
    : products;

  return (
    <section className="section_grid">
      <div className="container">
        <div className="products-grid user-grid">
          {/* Skeleton */}
          {loading &&
            Array.from({ length: limit || 6 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}

          {/* Suggestions */}
          {!loading &&
            !error &&
            displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="suggestion"
              />
            ))}
        </div>

        {error && <p className="error">Failed to load data</p>}
      </div>
    </section>
  );
};

export default SaintGeorgeSuggestions;
