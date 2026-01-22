import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ToastProvider } from "./contexts/ToastContext";

// Admin
import AdminLayout from "./layouts/AdminLayout";
import Profile from "./admin/pages/profile/Profile";
import HeroAdmin from "./admin/pages/HeroAdmin/HeroAdmin";
import CategoriesAdmin from "./admin/pages/CategoriesAdmin/CategoriesAdmin";
import ProductsAdmin from "./admin/pages/ProductsAdmin/ProductsAdmin";
import AdminLogin from "./admin/pages/AdminLogin/AdminLogin";
import ProtectedRoute from "./admin/ProtectedRoute";
import ContactUsAdmin from "./admin/pages/ContactUsAdmin/ContactUsAdmin";

// User
import UserLayout from "./layouts/UserLayout";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home/Home";
import Products from "./pages/products/Products";
import ProductDetail from "./pages/ProductDetails/ProductDetail";
import CategoryProducts from "./pages/CategoryProducts/CategoryProducts";
import Categories from "./pages/Categories/Categories";
import Contact from "./pages/ContactUs/Contact";
import BestSellers from "./pages/BestSellers/BestSellers";
import Offers from "./pages/Offers/Offers";
import Suggestions from "./pages/Suggestions/Suggestions";

import NotFound from "./pages/NotFound/NotFound";
import "./App.css";

function App() {
  return (
    <div className="main">
      <HelmetProvider>
        <LanguageProvider>
          <ToastProvider>
            <Router>
              <Routes>

                {/* Admin Login */}
                <Route path="/login" element={<AdminLogin />} />

                {/* Admin Protected */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Profile />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="hero" element={<HeroAdmin />} />
                  <Route path="categories" element={<CategoriesAdmin />} />
                  <Route path="products" element={<ProductsAdmin />} />
                  <Route path="contact" element={<ContactUsAdmin />} />
               
                  
                </Route>

                {/*  User Routes */}
                <Route element={<UserLayout />}>
                  <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                  <Route path="/products" element={<PageTransition><Products /></PageTransition>} />
                  <Route path="/product/:id" element={<PageTransition><ProductDetail /></PageTransition>} />
                  <Route path="/category/:id" element={<PageTransition><CategoryProducts /></PageTransition>} />
                  <Route path="/category" element={<PageTransition><Categories /></PageTransition>} />
                  <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                  <Route path="/bestsellers" element={<PageTransition><BestSellers /></PageTransition>} />
                  <Route path="/offers" element={<PageTransition><Offers /></PageTransition>} />
                  <Route path="/suggestions" element={<PageTransition><Suggestions /></PageTransition>} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Router>
          </ToastProvider>
        </LanguageProvider>
      </HelmetProvider>
    </div>
  );
}

export default App;

