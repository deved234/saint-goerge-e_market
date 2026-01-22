import AllCategories from "../../../components/AllCategories";
import { useLanguage } from "../../../contexts/LanguageContext";
const CategoriesAdmin = () => {
  const { language } = useLanguage();
  return (
    <div className="admin-content-page">
      <h2 className="admin-page-title">
        {language === "ar" ? "إدارةالاقسام" : "Categories Management"}
      </h2>
      <AllCategories isAdmin />
    </div>
  );
};

export default CategoriesAdmin;
