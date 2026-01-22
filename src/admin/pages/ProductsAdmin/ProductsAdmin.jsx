import { useState, useEffect } from "react";
import { useLanguage } from "../../../contexts/LanguageContext";
import SaintGeorgeProducts from "../../../components/SaintGeorgeProducts";
import { CgInsertAfterR } from "react-icons/cg";
import ProductForm from "./components/ProductsForm";
import "../../components/AdminNotification.css"

const ProductsAdmin = () => {
  const { language } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0); 

  //Notification
  const showNotification = (ar, en) => {
    setNotification({ ar, en });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="admin-content-page">
      {/* Notification */}
      {notification && (
        <div className="admin-notification">
          {language === "ar" ? notification.ar : notification.en}
        </div>
      )}

      <div className="admin-page-header">
        <h2 className="admin-page-title">
          {language === "ar" ? "إدارة المنتجات" : "Products Management"}
        </h2>

        {/* add */}
        <button
          className="products-add-btn"
          onClick={() => setShowForm(true)}
        >
          <CgInsertAfterR />
          {language === "ar" ? "إضافة " : "Add "}
        </button>
      </div>

      {/* form */}
      {showForm && (
        <ProductForm
          onClose={() => setShowForm(false)}
          onSuccess={(arMessage, enMessage) => {
            showNotification(arMessage, enMessage);
            setShowForm(false);
            setRefreshKey((prev) => prev + 1); 
          }}
        />
      )}

      {/* Products */}
      <SaintGeorgeProducts
        key={refreshKey} 
        isAdmin
        onNotify={showNotification} 
        onRefresh={() => setRefreshKey((prev) => prev + 1)}
      />
    </div>
  );
};

export default ProductsAdmin;



