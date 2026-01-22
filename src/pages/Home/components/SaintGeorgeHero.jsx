import  { useEffect, useState } from "react";
import "../styles/SaintGeorgeHero.css";
import "../../../admin/components/AdminNotification.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdvertisement } from "../../../store/features/advertisementSlice";
import {
  addHeroThunk,
  updateHeroThunk,
  deleteHeroThunk,
} from "../../../admin/features/adminSlice/heroAdminSlice";
import { useLanguage } from "../../../contexts/LanguageContext";
import HeroForm from "../../../admin/pages/HeroAdmin/components/HeroForm";
import {
  CgTrash,
  CgInsertAfterR,
  CgSync,
  CgChevronLeft,
  CgChevronRight,
} from "react-icons/cg";

const SaintGeorgeHero = ({ isAdmin = false }) => {
  const { language } = useLanguage();
  const dispatch = useDispatch();
  const { ads, status } = useSelector((state) => state.advertisement);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedHero, setSelectedHero] = useState(null);

  // Notification state
  const [notification, setNotification] = useState(null);

  /* ================= FETCH ================= */
  useEffect(() => {
    if (status === "idle") dispatch(fetchAdvertisement());
  }, [dispatch, status]);

  useEffect(() => {
    if (ads.length) setCurrentIndex(0);
  }, [ads]);

  /* ================= AUTO SLIDE (USER ONLY) ================= */
  useEffect(() => {
    if (!ads.length || isAdmin) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [ads, isAdmin]);

  const currentAd = ads[currentIndex];

  /* ================= MANUAL CONTROLS (ADMIN) ================= */
  const handleNext = () => {
    if (!ads.length) return;
    setCurrentIndex((prev) => (prev + 1) % ads.length);
  };

  const handlePrev = () => {
    if (!ads.length) return;
    setCurrentIndex((prev) =>
      prev === 0 ? ads.length - 1 : prev - 1
    );
  };

  /* ================= ADD ================= */
  const handleAdd = (formData) => {
    dispatch(addHeroThunk(formData))
      .then(() => {
        setOpenAdd(false);
        dispatch(fetchAdvertisement());
        setNotification("Hero added successfully ");
        setTimeout(() => setNotification(null), 3000);
      });
  };

  /* ================= EDIT ================= */
  const handleEdit = (formData) => {
    if (!selectedHero) return;

    dispatch(updateHeroThunk({ id: selectedHero.id, formData }))
      .then(() => {
        setOpenEdit(false);
        setSelectedHero(null);
        dispatch(fetchAdvertisement());
        setNotification("Hero updated successfully ");
        setTimeout(() => setNotification(null), 3000);
      });
  };

  /* ================= DELETE ================= */
  const handleDelete = () => {
    if (!currentAd) return;

    if (window.confirm("Delete this hero?")) {
      dispatch(deleteHeroThunk(currentAd.id))
        .then(() => {
          dispatch(fetchAdvertisement());
          setNotification("Hero deleted successfully ");
          setTimeout(() => setNotification(null), 3000);
        });
    }
  };

  return (
    <>
      {/* ================= NOTIFICATION ================= */}
      {notification && (
        <div className="admin-notification">
          {notification}
        </div>
      )}

      {/* ================= HERO SLIDER ================= */}
      <div
        className={`hero-container ${language === "ar" ? "rtl-hero" : "ltr-hero"}`}
        style={{
          backgroundImage: currentAd?.image
            ? `url(${import.meta.env.VITE_API_BASE_URL}/${currentAd.image})`
            : "",
        }}
      >
        <div className="hero-overlay">
          <h1 className="hero-title">
            {language === "ar" ? currentAd?.title_ar : currentAd?.title_en}
          </h1>
          <p className="hero-subtext">
            {language === "ar" ? currentAd?.description_ar : currentAd?.description_en}
          </p>
        </div>

        {/* ================= ADMIN CONTROLS ================= */}
        {isAdmin && (
          <div className="hero-admin-actions">
            <button className="admin-btn prev-hero" onClick={handlePrev}>
              <CgChevronLeft />
            </button>

            <button className="admin-btn next-hero" onClick={handleNext}>
              <CgChevronRight />
            </button>

            <button className="admin-btn add-hero" onClick={() => setOpenAdd(true)}>
              <CgInsertAfterR />
            </button>

            <button
              className="admin-btn edit-hero"
              onClick={() => {
                setSelectedHero(currentAd);
                setOpenEdit(true);
              }}
            >
              <CgSync />
            </button>

            <button className="admin-btn delete-hero" onClick={handleDelete}>
              <CgTrash />
            </button>
          </div>
        )}
      </div>

      {/* ================= ADD HERO FORM ================= */}
      <HeroForm
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSubmit={handleAdd}
      />

      {/* ================= EDIT HERO FORM ================= */}
      <HeroForm
        open={openEdit}
        onClose={() => {
          setOpenEdit(false);
          setSelectedHero(null);
        }}
        onSubmit={handleEdit}
        initialData={selectedHero}
      />
    </>
  );
};

export default SaintGeorgeHero;

