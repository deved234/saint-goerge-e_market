import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../store/features/categoriesSlice";
import {
  storeCategory,
  updateCategory,
  deleteCategory,
} from "../admin/features/adminSlice/adminCategoriesSlice";
import CategoryCircleSkeleton from "../components/Skeleton/CategoryCircleSkeleton";
import CategoryForm from "../admin/pages/CategoriesAdmin/components/CategoryForm";
import { CgTrash, CgInsertAfterR, CgSync } from "react-icons/cg";
import "./styles/AllCategories.css";

const AllCategories = ({ isAdmin = false, limit = null }) => {
  const { language } = useLanguage();
  const dispatch = useDispatch();

  const { categories, loading } = useSelector((state) => state.categories);
  const { loading: adminLoading } = useSelector(
    (state) => state.adminCategories
  );

  const [showForm, setShowForm] = useState(false);
  const [editCategory, setEditCategory] = useState(null);

  /* ================= NOTIFICATION STATE ================= */
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const displayedCategories = limit ? categories.slice(0, limit) : categories;

  /* ================= ADD CATEGORY ================= */
  const handleAddSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    dispatch(storeCategory(formData)).then(() => {
      dispatch(fetchCategories());
      setShowForm(false);
      e.target.reset();

      setNotification({
        ar: "تم إضافة القسم بنجاح ",
        en: "Category added successfully ",
      });
      setTimeout(() => setNotification(null), 3000);
    });
  };

  /* ================= UPDATE CATEGORY ================= */
  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    dispatch(
      updateCategory({
        id: editCategory.id,
        formData,
      })
    ).then(() => {
      dispatch(fetchCategories());
      setShowForm(false);
      setEditCategory(null);
      e.target.reset();

      setNotification({
        ar: "تم تعديل القسم بنجاح ",
        en: "Category updated successfully ",
      });
      setTimeout(() => setNotification(null), 3000);
    });
  };

  /* ================= DELETE CATEGORY ================= */
  const handleDelete = (id) => {
    if (
      window.confirm(
        language === "ar"
          ? "هل أنت متأكد أنك تريد حذف هذا القسم؟"
          : "Are you sure you want to delete this category?"
      )
    ) {
      dispatch(deleteCategory(id)).then(() => {
        dispatch(fetchCategories());

        setNotification({
          ar: "تم حذف القسم بنجاح ",
          en: "Category deleted successfully ",
        });
        setTimeout(() => setNotification(null), 3000);
      });
    }
  };

  const handleEdit = (category) => {
    setEditCategory(category);
    setShowForm(true);
  };

  return (
    <div className="circle-categories">
      {/* ================= NOTIFICATION ================= */}
      {notification && (
        <div className="categories-notification">
          {language === "ar" ? notification.ar : notification.en}
        </div>
      )}

      {/* ================= ADMIN ADD BUTTON ===================== */}
      {isAdmin && (
        <div className="admin-header-categories">
          <button
            className="add-btn"
            onClick={() => {
              setEditCategory(null);
              setShowForm(true);
            }}
          >
            <CgInsertAfterR />
            {language === "ar" ? " إضافة قسم" : " Add Category"}
          </button>
        </div>
      )}

      {/* ================= FORM ===================== */}
      {isAdmin && showForm && (
        <CategoryForm
          onSubmit={editCategory ? handleUpdateSubmit : handleAddSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditCategory(null);
          }}
          initialData={
            editCategory
              ? {
                  name_en: editCategory.name?.en,
                  name_ar: editCategory.name?.ar,
                  description_en: editCategory.description?.en,
                  description_ar: editCategory.description?.ar,
                }
              : {}
          }
          loading={adminLoading}
        />
      )}

      {/* ================= GRID ===================== */}
      <div
        className={`circle-grid ${
          language === "ar" ? "rtl-grid" : "ltr-grid"
        }`}
      >
        {loading &&
          Array.from({ length: limit || 8 }).map((_, index) => (
            <CategoryCircleSkeleton key={index} />
          ))}

        {!loading &&
          displayedCategories.map((category) => (
            <div key={category.id} className="circle-item admin-item">
              <div className="circle-img-wrapper">
                <img
                  src={category.image }
                  alt={language === "ar" ? category.name?.ar : category.name?.en}
                  className="circle-img"
                />
              </div>

              <p className="circle-label">
                {language === "ar" ? category.name?.ar : category.name?.en}
              </p>

              {!isAdmin && (
                <Link to={`/category/${category.id}`} className="overlay-link" />
              )}

              {isAdmin && (
                <div className="admin-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(category)}
                  >
                    <CgSync />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(category.id)}
                  >
                    <CgTrash />
                  </button>
                </div>
              )}
            </div>
          ))}

        {!loading && displayedCategories.length === 0 && (
          <p className="no-categories">
            {language === "ar" ? "لا توجد أقسام" : "No categories available"}
          </p>
        )}
      </div>
    </div>
  );
};

export default AllCategories;

