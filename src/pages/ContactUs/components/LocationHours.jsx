import { useSelector } from "react-redux";
import { HiLocationMarker, HiLink, HiClock } from "react-icons/hi";
import { useLanguage } from "../../../contexts/LanguageContext";
import "../styles/LocationHours.css";

const LocationHours = () => {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const { data, loading } = useSelector((state) => state.contact);
  const baseURL = import.meta.env.VITE_API_BASE_URL;

  if (loading) {
    return (
      <div className="location-hours">
        <div className="skeleton title"></div>
        <div className="skeleton card"></div>
        <div className="skeleton hours"></div>
      </div>
    );
  }

  if (!data) return null;

  const image = data.image?.[0];
  const location = data.address?.[0];
  const map = data.map?.[0];
  const hours = data.hours?.[0]?.split(",");

  return (
   <div className={`location-hours ${isArabic ? "right" : "left"}`}>
  <h3 className="section-title">
    {isArabic ? "الموقع وساعات العمل" : "Location and Opening Hours"}
  </h3>

  <div className="location-card fade-in">
    <div className="location-details">
      <div className="location-image">
        <img src={`${baseURL}/${image}`} alt="Saint George Market" />
      </div>

      <div className="location-info">
        <div className="info-row">
          <HiLocationMarker className="icon-location" />
          <span>
            <strong>{isArabic ? "الموقع:" : "Location:"}</strong> 
           <p>{location}</p>
          </span>
        </div>

        <div className="info-row">
          <HiLink className="icon-location" />
          <span>
            <strong>{isArabic ? "الخريطة:" : "Google Map:"}</strong>{" "}
            <a href={map} target="_blank" rel="noreferrer">
              {isArabic ? "عرض الخريطة" : "View on Map"}
            </a>
          </span>
        </div>
      </div>
    </div>

    <div className="hours-card fade-in">
      <div className="info-row">
        <HiClock className="icon-location" />
        <strong>{isArabic ? "ساعات العمل:" : "Opening Hours:"}</strong>
      </div>

      {hours?.map((h, i) => (
        <div key={i} className="hour-row">
          {h}
        </div>
      ))}
    </div>
  </div>
</div>

  );
};

export default LocationHours;

