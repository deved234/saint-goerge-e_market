import { Outlet } from "react-router-dom";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { FiMenu } from "react-icons/fi";
import Sidebar from "../admin/components/Sidebar/Sidebar";
import "./styles/AdminLayout.css";

const AdminLayout = () => {
  const { language } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className={`admin-layout ${
        language === "ar" ? "rtl" : "ltr"
      }`}
    >
      {/* MOBILE MENU BUTTON */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(true)}
      >
        <FiMenu />
      </button>

      {/* SIDEBAR */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* CONTENT */}
      <main className="admin-content">
        <Outlet />
      </main>

      {/* OVERLAY */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;
