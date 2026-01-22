import React from "react";
import SaintGeorgeHero from "../../../pages/Home/components/SaintGeorgeHero";
import { useLanguage } from "../../../contexts/LanguageContext";
const HeroAdmin = () => {
  const { language } = useLanguage();
  return (
    <div className="admin-content-page">
       <h2 className="admin-page-title">
        {language === "ar" ? "إدارة الإعلانات" : "Advertisement Management"}
      </h2>
      <SaintGeorgeHero isAdmin />
    </div>
  );
};

export default HeroAdmin;
