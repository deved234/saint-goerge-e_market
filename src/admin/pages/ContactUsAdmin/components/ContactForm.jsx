import { useDispatch, useSelector } from "react-redux";
import {
  createContact,
  updateContact,
  resetContactState,
} from "../../../features/adminSlice/adminContactSlice";

import { useEffect, useState } from "react";
import { useLanguage } from "../../../../contexts/LanguageContext";
import "../styles/ContactForm.css";

/* Helpers */
const parseSocialMedia = (value = "") => {
  const [facebook = "", whatsapp = "", instagram = ""] = value.split(",");
  return { facebook, whatsapp, instagram };
};

const ContactForm = ({ onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const data = useSelector((state) => state.contact.data);
  const { success, loading } = useSelector((state) => state.adminContact);

  const [form, setForm] = useState({
    phone: data?.phone?.[0] || "",
    email: data?.email?.[0] || "",
    address: data?.address?.[0] || "",
    map: data?.map?.[0] || "",
    hours: data?.hours?.[0] || "",
    social_media: parseSocialMedia(data?.social_media?.[0]),
  });

  const [image, setImage] = useState(null);

 useEffect(() => {
  if (success) {
    if (onSuccess) {
      onSuccess(
        isArabic ? "تم حفظ بيانات التواصل بنجاح" : "Contact info saved successfully",
        isArabic ? "تم التحديث بنجاح" : "Updated successfully"
      );
    }

    dispatch(resetContactState());
    onClose();
  }
}, [success, dispatch, onClose, isArabic, onSuccess]);


  const handleSubmit = (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("phone[]", form.phone);
    fd.append("email[]", form.email);
    fd.append("address[]", form.address);
    fd.append("map[]", form.map);
    fd.append("hours[]", form.hours);

    const socialCombined = [
      form.social_media.facebook,
      form.social_media.whatsapp,
      form.social_media.instagram,
    ]
      .filter(Boolean)
      .join(",");

    fd.append("social_media[]", socialCombined);
    if (image) fd.append("image[]", image);

    if (data?.id) {
      dispatch(updateContact({ id: data.id, formData: fd }));
    } else {
      dispatch(createContact(fd));
    }
  };

  return (
    <div className="modal" dir={isArabic ? "rtl" : "ltr"}>
      <div className="modal-content">
        <form className="contact_form" onSubmit={handleSubmit}>
          <h3>
            {data?.id
              ? isArabic
                ? "تعديل بيانات التواصل"
                : "Edit Contact Info"
              : isArabic
              ? "إضافة بيانات التواصل"
              : "Add Contact Info"}
          </h3>

          <input value={form.phone} placeholder={isArabic ? "رقم الهاتف" : "Phone"}
            onChange={(e) => setForm({ ...form, phone: e.target.value })} />

          <input value={form.email} placeholder={isArabic ? "البريد الإلكتروني" : "Email"}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />

          <input value={form.address} placeholder={isArabic ? "العنوان" : "Address"}
            onChange={(e) => setForm({ ...form, address: e.target.value })} />

          <input value={form.map} placeholder={isArabic ? "رابط الخريطة" : "Map Link"}
            onChange={(e) => setForm({ ...form, map: e.target.value })} />

          <input value={form.hours} placeholder={isArabic ? "ساعات العمل" : "Working Hours"}
            onChange={(e) => setForm({ ...form, hours: e.target.value })} />

          <input
            value={form.social_media.facebook}
            placeholder={isArabic ? "رابط فيسبوك" : "Facebook Link"}
            onChange={(e) =>
              setForm({
                ...form,
                social_media: { ...form.social_media, facebook: e.target.value },
              })
            }
          />

          <input
            value={form.social_media.whatsapp}
            placeholder={isArabic ? "رابط واتساب" : "WhatsApp Link"}
            onChange={(e) =>
              setForm({
                ...form,
                social_media: { ...form.social_media, whatsapp: e.target.value },
              })
            }
          />

          <input
            value={form.social_media.instagram}
            placeholder={isArabic ? "رابط إنستجرام" : "Instagram Link"}
            onChange={(e) =>
              setForm({
                ...form,
                social_media: { ...form.social_media, instagram: e.target.value },
              })
            }
          />

          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />

          <div className="modal-actions">
            <button className="primary" type="submit" disabled={loading}>
              {loading ? (isArabic ? "جارٍ الحفظ..." : "Saving...") : isArabic ? "حفظ" : "Save"}
            </button>
            <button className="cancel" type="button" onClick={onClose}>
              {isArabic ? "إلغاء" : "Cancel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;

