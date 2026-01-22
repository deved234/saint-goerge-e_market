import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getProfileThunk,
  updateProfileThunk,
  deleteProfileThunk,
} from "../../features/adminSlice/profileSlice";
import {
  MdEmail,
  MdPerson,
  MdPhone,
  MdLock,
  MdVisibility,
  MdVisibilityOff,
  MdDelete,
} from "react-icons/md";
import { CgSync } from "react-icons/cg";
import { useLanguage } from "../../../contexts/LanguageContext";
import ProfileSkeleton from "../../../components/Skeleton/ProfileSkeleton";
import "./Profile.css";

const Profile = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.profile);
  const { language } = useLanguage();

  const [editMode, setEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    username: "",
    phone: "",
    password: "",
  });

  useEffect(() => {
    dispatch(getProfileThunk());
  }, [dispatch]);

  useEffect(() => {
    if (data) {
      setForm({
        email: data.email || "",
        username: data.username || "",
        phone: data.phone || "",
        password: "",
      });
    }
  }, [data]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("email", form.email);
    formData.append("username", form.username);
    formData.append("phone", form.phone);
    if (form.password) formData.append("password", form.password);
    formData.append("_method", "PUT");

    dispatch(updateProfileThunk(formData));
    setEditMode(false);
  };

  const handleDelete = () => {
    if (
      window.confirm(
        language === "ar"
          ? "هل أنت متأكد من حذف الحساب؟"
          : "Are you sure you want to delete this account?"
      )
    ) {
      dispatch(deleteProfileThunk());
    }
  };

  if (loading) return <ProfileSkeleton />;

  return (
    <div className="admin-content-page">
      {/* Header */}
      <div className="profile-header">
        <h2 className="admin-page-title">
          {language === "ar" ? "الملف الشخصي" : "Profile"}
        </h2>

        {!editMode ? (
          <button
            className="Profile-top-btn Profile-edit "
            onClick={() => setEditMode(true)}
          >
            <CgSync />
          </button>
        ) : (
          <div className="top-actions">
            <button
              className="Profile-top-btn Profile-Save"
              onClick={handleUpdate}
            >
              {language === "ar" ? "حفظ" : "Save"}
            </button>
            <button
              className="cancel-top-btn"
              onClick={() => setEditMode(false)}
            >
              {language === "ar" ? "إلغاء" : "Cancel"}
            </button>
          </div>
        )}
      </div>

      {/* Form (same UI in both states) */}
      <form className="profile-form-layout" onSubmit={handleUpdate}>
        <label>{language === "ar" ? "البريد الإلكتروني" : "Email"}</label>
        <div className="input-group">
          <MdEmail />
          <input
            type="email"
            name="email"
            value={form.email}
            disabled={!editMode}
            onChange={handleChange}
          />
        </div>

        <label>{language === "ar" ? "اسم المستخدم" : "Username"}</label>
        <div className="input-group">
          <MdPerson />
          <input
            type="text"
            name="username"
            value={form.username}
            disabled={!editMode}
            onChange={handleChange}
          />
        </div>

        <label>{language === "ar" ? "رقم الهاتف" : "Phone"}</label>
        <div className="input-group">
          <MdPhone />
          <input
            type="text"
            name="phone"
            value={form.phone}
            disabled={!editMode}
            onChange={handleChange}
          />
        </div>

        <label>{language === "ar" ? "كلمة المرور" : "Password"}</label>
        <div className="input-group">
          <MdLock />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            disabled={!editMode}
            onChange={handleChange}
            placeholder={editMode ? "Enter new password" : "••••••••"}
          />

          <span
            className={`eye ${!editMode ? "disabled-eye" : ""}`}
            onClick={() => editMode && setShowPassword(!showPassword)}
          >
            {showPassword ? <MdVisibility /> : <MdVisibilityOff />}
          </span>
        </div>
      </form>

      {!editMode && (
        <button className="delete-account-btn" onClick={handleDelete}>
          <MdDelete /> {language === "ar" ? "حذف الحساب" : "Delete Account"}
        </button>
      )}
    </div>
  );
};

export default Profile;


