import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNavbarProducts } from "../store/features/navbarProductsSlice";
import { selectOffers } from "../store/Selectors/productsSelectors";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./Skeleton/ProductCardSkeleton";
import "./styles/products-grid.css";

const SaintGeorgeOffers = ({ limit = null }) => {
  const dispatch = useDispatch();

  const offers = useSelector(selectOffers);
  const { loading, error, products } = useSelector(
    (state) => state.products
  );

  /* =====================
     FETCH ONCE
  ===================== */
  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(fetchNavbarProducts());
    }
  }, [dispatch, products]);

  /* =====================
     DISPLAYED DATA
  ===================== */
  const displayedOffers = limit
    ? offers.slice(0, limit)
    : offers;

  return (
    <section className="section_grid">
      <div className="container">
        <div className="products-grid user-grid">
          {/* Skeleton */}
          {loading &&
            Array.from({ length: limit || 3 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}

          {/* Offers */}
          {!loading &&
            !error &&
            displayedOffers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="offer"
              />
            ))}
        </div>

        {error && <p className="error">Failed to load offers</p>}
      </div>
    </section>
  );
};

export default SaintGeorgeOffers;
