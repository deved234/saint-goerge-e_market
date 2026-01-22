import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createProduct,
  updateProduct,
} from "../../../features/adminSlice/adminProductsSlice";
import { fetchAdminCategories } from "../../../features/adminSlice/adminCategoryDropdownSlice";
import { fetchNavbarProducts } from "../../../../store/features/navbarProductsSlice";
import { useLanguage } from "../../../../contexts/LanguageContext";
import "../styles/ProductForm.css";
import Select from "react-select";

const ProductForm = ({ onClose, initialData = null, onSuccess }) => {
  const dispatch = useDispatch();
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const { categories, loading } = useSelector(
    (state) => state.adminCategoryDropdown
  );

  const [form, setForm] = useState({
    name_ar: "",
    name_en: "",
    description_ar: "",
    description_en: "",
    category_id: "",
    price: "",
    quantity: "",
    discount_percentage: "",
    discount_start_date: "",
    discount_end_date: "",
    best_seller: false,
    suggested_products: false,
    image: null,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(fetchAdminCategories());

    if (initialData) {
      setForm({
        name_ar: initialData.name_ar || "",
        name_en: initialData.name_en || "",
        description_ar: initialData.description_ar || "",
        description_en: initialData.description_en || "",
        category_id: initialData.category?.id || "",
        price: initialData.price || "",
        quantity: initialData.quantity || "",
        discount_percentage: initialData.discount_percentage || "",
        discount_start_date: initialData.discount_start_date || "",
        discount_end_date: initialData.discount_end_date || "",
        best_seller: Boolean(initialData.best_seller),
        suggested_products: Boolean(initialData.suggested_products),
        image: null,
      });
    }
  }, [dispatch, initialData]);

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let tempErrors = {};

    // Validation messages
    const messages = {
      name_ar: isArabic ? "الاسم بالعربي مطلوب" : "Arabic Name is required",
      name_en: isArabic ? "الاسم بالإنجليزي مطلوب" : "English Name is required",
      description_ar: isArabic ? "الوصف بالعربي مطلوب" : "Arabic Description is required",
      description_en: isArabic ? "الوصف بالإنجليزي مطلوب" : "English Description is required",
      category_id: isArabic ? "القسم مطلوب" : "Category is required",
      price: isArabic ? "السعر مطلوب" : "Price is required",
      quantity: isArabic ? "الكمية مطلوبة" : "Quantity is required",
      image: isArabic ? "صورة المنتج مطلوبة" : "Product image is required",
      discountOrFlag: isArabic
        ? "يجب إدخال نسبة خصم أو اختيار الأكثر مبيعًا أو منتج مقترح"
        : "Enter discount or select Best Seller / Suggested Product",
    };

    // Required fields
    if (!form.name_ar.trim()) tempErrors.name_ar = messages.name_ar;
    if (!form.name_en.trim()) tempErrors.name_en = messages.name_en;
    if (!form.description_ar.trim()) tempErrors.description_ar = messages.description_ar;
    if (!form.description_en.trim()) tempErrors.description_en = messages.description_en;
    if (!form.category_id) tempErrors.category_id = messages.category_id;
    if (!form.price) tempErrors.price = messages.price;
    if (!form.quantity) tempErrors.quantity = messages.quantity;
    if (!form.image && !initialData) tempErrors.image = messages.image;

    // At least one of discount/best_seller/suggested_products
    if (!form.discount_percentage && !form.best_seller && !form.suggested_products) {
      tempErrors.discountOrFlag = messages.discountOrFlag;
    }

    setErrors(tempErrors);

  if (Object.keys(tempErrors).length > 0) return;

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      if (form[key] !== null && form[key] !== "") {
        formData.append(key, form[key]);
      }
    });

    if (initialData) {
      dispatch(updateProduct({ id: initialData.id, formData }))
        .then(() => {
          dispatch(fetchNavbarProducts());
          if (onSuccess)
            onSuccess("تم تعديل المنتج بنجاح ", "Product updated successfully ");
        });
    } else {
      dispatch(createProduct(formData))
        .then(() => {
          dispatch(fetchNavbarProducts());
          if (onSuccess)
            onSuccess("تم إضافة المنتج بنجاح ", "Product added successfully ");
        });
    }

    onClose();
  };
  return (
    <div className="products-form-wrapper">
      <div
        className={`products-modal-content ${isArabic ? "rtl" : "ltr"}`}
        dir={isArabic ? "rtl" : "ltr"}
      >
        <h3>
          {initialData
            ? isArabic
              ? "تعديل منتج"
              : "Edit Product"
            : isArabic
            ? "إضافة منتج"
            : "Add Product"}
        </h3>
        <form className="products-form" onSubmit={handleSubmit}>
          {/* Name Arabic */}
          <input
            className="produts-input"
            name="name_ar"
            placeholder={isArabic ? "الاسم بالعربي" : "Arabic Name"}
            value={form.name_ar}
            onChange={handleChange}
          />
          {errors.name_ar && <p className="error">{errors.name_ar}</p>}

          {/* Name English */}
          <input
            className="produts-input"
            name="name_en"
            placeholder={isArabic ? "الاسم بالإنجليزي" : "English Name"}
            value={form.name_en}
            onChange={handleChange}
          />
          {errors.name_en && <p className="error">{errors.name_en}</p>}

          {/* Description Arabic */}
          <textarea
            name="description_ar"
            placeholder={isArabic ? "الوصف بالعربي" : "Arabic Description"}
            value={form.description_ar}
            onChange={handleChange}
          />
          {errors.description_ar && <p className="error">{errors.description_ar}</p>}

          {/* Description English */}
          <textarea
            name="description_en"
            placeholder={isArabic ? "الوصف بالإنجليزي" : "English Description"}
            value={form.description_en}
            onChange={handleChange}
          />
          {errors.description_en && <p className="error">{errors.description_en}</p>}

          {/* Category */}
          <Select
            value={
              categories.find((c) => c.id === form.category_id)
                ? {
                    value: form.category_id,
                    label: isArabic
                      ? categories.find((c) => c.id === form.category_id).name_ar
                      : categories.find((c) => c.id === form.category_id).name_en,
                  }
                : null
            }
            onChange={(option) =>
              setForm((prev) => ({ ...prev, category_id: option.value }))
            }
            options={categories.map((cat) => ({
              value: cat.id,
              label: isArabic ? cat.name_ar : cat.name_en,
            }))}
            placeholder={isArabic ? "اختر القسم" : "Select Category"}
            isLoading={loading}
            styles={{
              control: (base, state) => ({
                ...base,
                borderRadius: 14,
                borderColor: state.isFocused ? "#d84f57" : "#d84f57",
                boxShadow: "none",
                cursor: "pointer",
              }),
              menu: (base) => ({ ...base, borderRadius: 14, overflow: "hidden" }),
              menuList: (base) => ({ ...base, maxHeight: 300, overflowY: "auto" }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? "#d84f57"
                  : state.isFocused
                  ? "#fbe4e6"
                  : "#fff",
                color: state.isSelected ? "#fff" : "#333",
                cursor: "pointer",
              }),
              singleValue: (base) => ({ ...base, color: "#d84f57" }),
            }}
          />
          {errors.category_id && <p className="error">{errors.category_id}</p>}

          {/* Price */}
          <input
            className="produts-input"
            name="price"
            placeholder={isArabic ? "السعر" : "Price"}
            value={form.price}
            onChange={handleChange}
          />
          {errors.price && <p className="error">{errors.price}</p>}

          {/* Quantity */}
          <input
            className="produts-input"
            name="quantity"
            placeholder={isArabic ? "الكمية" : "Quantity"}
            value={form.quantity}
            onChange={handleChange}
          />
          {errors.quantity && <p className="error">{errors.quantity}</p>}

          {/* Discount */}
          <input
            className="produts-input"
            name="discount_percentage"
            placeholder={isArabic ? "نسبة الخصم" : "Discount %"}
            value={form.discount_percentage}
            onChange={handleChange}
          />

          {/* Discount Dates */}
          <input
            className="products-time produts-input"
            type="date"
            name="discount_start_date"
            value={form.discount_start_date}
            onChange={handleChange}
          />
          <input
            className="products-time produts-input"
            type="date"
            name="discount_end_date"
            value={form.discount_end_date}
            onChange={handleChange}
          />

          {/* Best Seller */}
          <div className="choose">
            <label htmlFor="BestSeller-true">
              {isArabic ? "الأكثر مبيعًا" : "Best Seller"}
            </label>
            <input
              id="BestSeller-true"
              type="checkbox"
              name="best_seller"
              checked={form.best_seller}
              onChange={handleChange}
            />
          </div>

          {/* Suggested Product */}
          <div className="choose">
            <label htmlFor="Suggested-true">
              {isArabic ? "منتج مقترح" : "Suggested Product"}
            </label>
            <input
              id="Suggested-true"
              type="checkbox"
              name="suggested_products"
              checked={form.suggested_products}
              onChange={handleChange}
            />
          </div>
          {errors.discountOrFlag && <p className="error">{errors.discountOrFlag}</p>}

          {/* Image */}
          <input
            className="produts-input"
            type="file"
            name="image"
            onChange={handleChange}
          />
          {errors.image && <p className="error">{errors.image}</p>}

          {/* Actions */}
          <div className="Product-form-actions">
            <button type="submit">{isArabic ? "حفظ" : "Save"}</button>
            <button type="button" onClick={onClose}>
              {isArabic ? "إلغاء" : "Cancel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;






