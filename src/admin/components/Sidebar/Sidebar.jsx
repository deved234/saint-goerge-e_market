import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiX } from "react-icons/fi";
import { logoutThunk } from "../../features/adminSlice/authSlice";
import { useLanguage } from "../../../contexts/LanguageContext";
import "./Sidebar.css";

const Sidebar = ({ isOpen = false, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const { language, toggleLanguage } = useLanguage();

  const handleLogout = async () => {
    try {
      await dispatch(logoutThunk()).unwrap();
      navigate("/login", { replace: true });
    } catch {
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside
      className={`sidebar
        ${isOpen ? "open" : ""}
        ${language === "ar" ? "rtl-admin" : "ltr-admin"}
      `}
    >
      {/* MOBILE CLOSE */}
      <button className="close-btn" onClick={onClose}>
        <FiX />
      </button>

      {/* Language */}
      <button className="Sidebar-lang-btn" onClick={toggleLanguage}>
        {language === "ar" ? "English" : "العربية"}
      </button>

      <NavLink to="/admin/profile">{language === "ar" ? "الملف الشخصي" : "Profile"}</NavLink>
      <NavLink to="/admin/hero">{language === "ar" ? "الإعلانات" : "Advertisement"}</NavLink>
      <NavLink to="/admin/categories">{language === "ar" ? "الاقسام" : "Categories"}</NavLink>
      <NavLink to="/admin/products">{language === "ar" ? "المنتجات" : "Products"}</NavLink>
      <NavLink to="/admin/contact">{language === "ar" ? " الاتصال" : "Contact"}</NavLink>

      <button
        className="logout-btn"
        onClick={handleLogout}
        disabled={loading}
      >
        {loading
          ? language === "ar"
            ? "جاري الخروج..."
            : "Logging out..."
          : language === "ar"
          ? "تسجيل الخروج"
          : "Logout"}
      </button>
    </aside>
  );
};

export default Sidebar;
