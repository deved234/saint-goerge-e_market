import { useState, useEffect } from "react";
import { useLanguage } from "../../../../contexts/LanguageContext";
import "../styles/HeroForm.css";

const HeroForm = ({ open, onClose, onSubmit, initialData }) => {
  const { language } = useLanguage(); 
  const isArabic = language === "ar";

  const [form, setForm] = useState({
    title_en: "",
    title_ar: "",
    description_en: "",
    description_ar: "",
    start_time: "",
    end_time: "",
    image: null,
  });

  const formatDateTimeLocal = (value) => {
    if (!value) return "";
    return value.slice(0, 16);
  };

  useEffect(() => {
    if (initialData) {
      setForm({
        title_en: initialData.title_en || "",
        title_ar: initialData.title_ar || "",
        description_en: initialData.description_en || "",
        description_ar: initialData.description_ar || "",
        start_time: formatDateTimeLocal(initialData.start_time),
        end_time: formatDateTimeLocal(initialData.end_time),
        image: null,
      });
    }
  }, [initialData]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const toUTC = (localDateTime) => {
    if (!localDateTime) return "";
    return new Date(localDateTime).toISOString();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title_en", form.title_en);
    formData.append("title_ar", form.title_ar);
    formData.append("description_en", form.description_en);
    formData.append("description_ar", form.description_ar);
    formData.append("start_time", toUTC(form.start_time));
    formData.append("end_time", toUTC(form.end_time));

    if (form.image) formData.append("image", form.image);

    onSubmit(formData);
  };

  return (
    <div className="hero-modal">
      <div
        className={`hero-modal-content ${isArabic ? "rtl" : "ltr"}`}
      >
        <h3>
          {initialData
            ? isArabic
              ? "تعديل الإعلان"
              : "Edit Advertisement"
            : isArabic
            ? "إضافة إعلان"
            : "Add Advertisement"}
        </h3>

        {/* SCROLLABLE FORM */}
        <form className="hero-form-scroll" onSubmit={handleSubmit}>
          <label>{isArabic ? "العنوان (إنجليزي)" : "Title (English)"}</label>
          <input
            name="title_en"
            placeholder={isArabic ? "Title in English" : "Title in English"}
            value={form.title_en}
            onChange={handleChange}
          />

          <label>{isArabic ? "العنوان (عربي)" : "Title (Arabic)"}</label>
          <input
            name="title_ar"
            placeholder={isArabic ? "العنوان بالعربية" : "Arabic Title"}
            value={form.title_ar}
            onChange={handleChange}
          />

          <label>{isArabic ? "الوصف (إنجليزي)" : "Description (English)"}</label>
          <textarea
            name="description_en"
            placeholder={
              isArabic ? "الوصف بالإنجليزية" : "English Description"
            }
            value={form.description_en}
            onChange={handleChange}
          />

          <label>{isArabic ? "الوصف (عربي)" : "Description (Arabic)"}</label>
          <textarea
            name="description_ar"
            placeholder={isArabic ? "الوصف بالعربية" : "Arabic Description"}
            value={form.description_ar}
            onChange={handleChange}
          />

          <label>{isArabic ? "تاريخ البداية" : "Start Date"}</label>
          <input
          className=" advertisement-time"
            type="datetime-local"
            name="start_time"
            value={form.start_time}
            onChange={handleChange}
          />

          <label>{isArabic ? "تاريخ النهاية" : "End Date"}</label>
          <input
          className=" advertisement-time"
            type="datetime-local"
            name="end_time"
            value={form.end_time}
            onChange={handleChange}
          />

          <label>{isArabic ? "صورة الإعلان" : "Advertisement Image"}</label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            required={!initialData}
          />

          <div className="hero-actions ">
            <button type="submit">
              {isArabic ? "حفظ" : "Save"}
            </button>
            <button type="button" onClick={onClose}>
              {isArabic ? "إلغاء" : "Cancel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HeroForm;
