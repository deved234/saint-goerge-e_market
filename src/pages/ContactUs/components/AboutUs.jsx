import { useLanguage } from "../../../contexts/LanguageContext";
import "../styles/AboutUs.css";

const AboutUs = () => {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  return (
    <div className={`about-us ${isArabic ? "rtl" : "ltr"}`} id="about">
      <h3>{isArabic ? "من نحن" : "About Us"}</h3>

      <p>
        {isArabic
          ? "في سوق سانت جورج، نقدم لك طعم البيت في قلب دولة الولايات المتحدة الأمريكية. متجرنا متخصص في اللحم الحلال الطازجة، والبقالة الشرق أوسطية الأصيلة، والضروريات اليومية لجميع أفراد الأسرة. من التوابل التقليدية ومنتجات الألبان إلى المنتجات الطازجة والمخبوزات، نهدف إلى توفير الجودة والأصالة والراحة في كل زيارة."
          : "At Saint George Market, we bring the taste of home to the heart of the USA. Our store specializes in fresh halal meats, authentic Middle Eastern groceries, and everyday essentials for the whole family. From traditional spices and dairy to fresh produce and baked goods, we aim to provide quality, authenticity, and convenience in every visit."}
      </p>
    </div>
  );
};

export default AboutUs;
