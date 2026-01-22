import React from "react";
import "../styles/PrivacyPolicy.css";
import { useLanguage } from "../../../contexts/LanguageContext";

const PrivacyPolicy = () => {
  const { language } = useLanguage();

  return (
    <div
      className={`section-card privacy-card ${
        language === "ar" ? "rtl" : "ltr"
      }`}
    >
      <h3>{language === "ar" ? "سياسة الخصوصية" : "Privacy and Policy"}</h3>

      <p className="privacy-intro">
        {language === "ar"
          ? "في سوق سانت جورج، نحترم خصوصيتك."
          : "At Saint George Market, we respect your privacy."}
      </p>

      <ul className="privacy-list">
        <li>
          {language === "ar"
            ? "لا نطلب إنشاء حسابات أو تسجيل دخول."
            : "We do not require sign-ups or accounts."}
        </li>
        <li>
          {language === "ar"
            ? "نقوم فقط بجمع معلومات تصفح أساسية لتحسين تجربتك."
            : "We only collect basic browsing information (like pages visited and cookies) to improve your experience."}
        </li>
        <li>
          {language === "ar"
            ? "لا يتم بيع أو مشاركة بياناتك إلا مع أدوات موثوقة لتشغيل الموقع."
            : "Your information is never sold or shared, except with trusted tools that help us run the website."}
        </li>
        <li>
          {language === "ar"
            ? "يمكنك تعطيل الكوكيز في أي وقت من إعدادات المتصفح."
            : "You can disable cookies anytime in your browser settings."}
        </li>
      </ul>

      <p className="privacy-contact">
        {language === "ar"
          ? "لأي استفسارات، تواصل معنا على:"
          : "For any questions, contact us at:"}{" "}
        <span>6153600096</span>
      </p>
    </div>
  );
};

export default PrivacyPolicy;
