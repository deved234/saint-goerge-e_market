import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNavbarProducts } from "../store/features/navbarProductsSlice";
import { selectFilteredProducts } from "../store/Selectors/productsSelectors";
import { deleteProduct } from "../admin/features/adminSlice/adminProductsSlice";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./Skeleton/ProductCardSkeleton";
import ProductForm from "../admin/pages/ProductsAdmin/components/ProductsForm";
import "./styles/products-grid.css";

const SaintGeorgeProducts = ({
  isAdmin = false,
  products: productsFromProps,
  loading: loadingFromProps,
  onNotify,
  onRefresh,
}) => {
  const dispatch = useDispatch();
  const products = productsFromProps || useSelector(selectFilteredProducts);
  const { loading: loadingFromState, error } = useSelector(
    (state) => state.products
  );
  const loading =
    loadingFromProps !== undefined ? loadingFromProps : loadingFromState;

  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    if (!productsFromProps) dispatch(fetchNavbarProducts());
  }, [dispatch, productsFromProps]);

  const getVariant = (product) => {
    if (Number(product.discount_percentage) > 0) return "offer";
    if (product.best_seller) return "bestseller";
    if (product.suggested_products) return "suggestion";
    return null;
  };
  const handleDelete = (id) => {
    if (window.confirm("هل أنت متأكد من حذف المنتج؟")) {
      dispatch(deleteProduct(id)).then(() => {
        dispatch(fetchNavbarProducts());
        if (onNotify)
          onNotify("تم حذف المنتج بنجاح ", "Product deleted successfully ");
        if (onRefresh) onRefresh();
      });
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  return (
    <section className="section_grid">
      <div className="container">
        <div
          className={`products-grid ${isAdmin ? "admin-grid" : "user-grid"}`}
          key={products.length}
        >
          {loading &&
            Array.from({ length: 9 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}

          {!loading &&
            !error &&
            (products.length === 0 ? (
              <p style={{ textAlign: "center" }}>لا توجد منتجات</p>
            ) : (
              products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant={getVariant(product)}
                  isAdmin={isAdmin}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            ))}
        </div>

        {editingProduct && (
          <ProductForm
            initialData={editingProduct}
            onClose={() => setEditingProduct(null)}
            onSuccess={(arMessage, enMessage) => {
              if (onNotify) onNotify(arMessage, enMessage);
              if (onRefresh) onRefresh();
              setEditingProduct(null);
            }}
          />
        )}

        {error && <p className="error">{error}</p>}
      </div>
    </section>
  );
};

export default SaintGeorgeProducts;
