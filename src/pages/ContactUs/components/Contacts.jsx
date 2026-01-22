import { useSelector } from "react-redux";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { useLanguage } from "../../../contexts/LanguageContext";
import "../styles/Contacts.css";

const Contacts = () => {
  const data = useSelector((state) => state.contact.data);
  const { language } = useLanguage();
  const getSocialIcon = (link) => {
    const lower = link.toLowerCase();

    if (lower.includes("facebook")) return <FaFacebookF />;
    if (lower.includes("instagram")) return <FaInstagram />;
    if (lower.includes("whatsapp") || lower.includes("wa.me"))
      return <FaWhatsapp />;

    return null;
  };

  if (!data) return null;

  const phones = data.phone?.[0]?.split(",") || [];
  const emails = data.email?.[0]?.split(",") || [];
  const socials = data.social_media?.[0]?.split(",") || [];

  return (
    <div className={`contacts-section ${language === "ar" ? "rtl" : "ltr"}`}>
      <h3 className="section-title">
        {language === "ar" ? "وسائل التواصل" : "Contacts"}
      </h3>
      <div className="section-card contacts">
        {phones.map((p, i) => (
          <div key={i} className="info-row-socials">
            <span className="icon-contacts">
              <FaPhoneAlt />
            </span>
            <span>
              <strong>{language === "ar" ? "الهاتف:" : "Phone:"} </strong>
              <p>{p}</p>
            </span>
          </div>
        ))}

        {emails.map((e, i) => (
          <div key={i} className="info-row-socials">
            <span className="icon-contacts">
              <FaEnvelope />
            </span>
            <span>
              <strong>{language === "ar" ? "البريد:" : "Email:"} </strong>
              <p>{e}</p>
            </span>
          </div>
        ))}
        <div className="info-row-socials">
          <span className="icon-contacts">
            <FaFacebookF />
          </span>

          <span>
            <strong>{language === "ar" ? "المنصات:" : "Platforms:"}</strong>
          </span>

          <div className="contacts-social-links">
            {socials.map((link, i) => (
              <a
                key={i}
                href={link.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="contacts-social-icon"
              >
                {getSocialIcon(link)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
