import React from "react";
import "../styles/CategoryForm.css";
import { useLanguage } from "../../../../contexts/LanguageContext";

const CategoryForm = ({
  onSubmit,
  onCancel,
  initialData = {},
  loading,
}) => {
  const { language } = useLanguage();

  const t = {
    en: {
      name_en: "Name (EN)",
      name_ar: "Name (AR)",
      desc_en: "Description (EN)",
      desc_ar: "Description (AR)",
      save: "Save",
      saving: "Saving...",
      cancel: "Cancel",
    },
    ar: {
      name_en: "الاسم (EN)",
      name_ar: "الاسم (AR)",
      desc_en: "الوصف (EN)",
      desc_ar: "الوصف (AR)",
      save: "حفظ",
      saving: "جاري الحفظ...",
      cancel: "إلغاء",
    },
  };

  return (
    <div
      className="category-form-wrapper"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <form className="category-form" onSubmit={onSubmit}>
        <input
          type="text"
          name="name_en"
          placeholder={t[language].name_en}
          defaultValue={initialData.name_en || ""}
          required
        />

        <input
          type="text"
          name="name_ar"
          placeholder={t[language].name_ar}
          defaultValue={initialData.name_ar || ""}
          required
        />

        <input
          type="text"
          name="description_en"
          placeholder={t[language].desc_en}
          defaultValue={initialData.description_en || ""}
        />

        <input
          type="text"
          name="description_ar"
          placeholder={t[language].desc_ar}
          defaultValue={initialData.description_ar || ""}
        />

        <input type="file" name="image" accept="image/*" />

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? t[language].saving : t[language].save}
          </button>

          <button type="button" onClick={onCancel}>
            {t[language].cancel}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CategoryForm;

