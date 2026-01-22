import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLanguage } from "../../../contexts/LanguageContext";
import { fetchContact } from "../../../store/features/contactSlice";
import { CgInsertAfterR, CgSync } from "react-icons/cg";

import Contacts from "../../../pages/ContactUs/components/Contacts";
import LocationHours from "../../../pages/ContactUs/components/LocationHours";
import ContactForm from "./components/ContactForm";

import "./styles/ContactUsAdmin.css";
import "../../components/AdminNotification.css";

const ContactUsAdmin = () => {
  const { language } = useLanguage();
  const dispatch = useDispatch();

  const [openForm, setOpenForm] = useState(false);
  const [notification, setNotification] = useState(null);

  /* =========================
     Fetch contact once
  ========================= */
  useEffect(() => {
    dispatch(fetchContact());
  }, [dispatch]);

  /* =========================
     Notification handler
  ========================= */
  const showNotification = (ar, en) => {
    setNotification({ ar, en });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div
      className="admin-content-page"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      {/* =========================
          Notification
      ========================= */}
      {notification && (
        <div className="admin-notification">
          {language === "ar" ? notification.ar : notification.en}
        </div>
      )}

      <h2 className="admin-page-title">
        {language === "ar" ? "إدارة التواصل" : "Contact Management"}
      </h2>

      {/* =========================
          Actions
      ========================= */}
      <div className="contact-admin-actions">
        <button onClick={() => setOpenForm(true)}>
          <CgInsertAfterR />
        </button>

        <button onClick={() => dispatch(fetchContact())}>
          <CgSync />
        </button>
      </div>

      {/* =========================
          Content
      ========================= */}
      <LocationHours />
      <Contacts />

      {/* =========================
          Form Modal
      ========================= */}
      {openForm && (
        <ContactForm
          onClose={() => setOpenForm(false)}
          onSuccess={() => {
            showNotification(
              "تم حفظ بيانات التواصل بنجاح",
              "Contact info saved successfully"
            );
            dispatch(fetchContact());
            setOpenForm(false);
          }}
        />
      )}
    </div>
  );
};

export default ContactUsAdmin;
