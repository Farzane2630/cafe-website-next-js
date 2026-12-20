import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "@/Components/cart/CartDrawer";
import ToastContainer from "@/Components/ui/ToastContainer";
import { useLanguage } from "@/context/LanguageContext";

export default function Layout({ children }) {
  const { dict, dir } = useLanguage();

  return (
    <div dir={dir} className="flex min-h-screen flex-col bg-canvas text-ink">
      <a href="#main-content" className="skip-link">
        {dict.skipToContent}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}
