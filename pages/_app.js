import {
  Fraunces,
  Markazi_Text,
  Plus_Jakarta_Sans,
  Vazirmatn,
} from "next/font/google";
import Layout from "@/Components/layout/Layout";
import { LanguageProvider } from "@/context/LanguageContext";
import { ToastProvider } from "@/context/ToastContext";
import { CartProvider } from "@/context/CartContext";
import "@/styles/globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const markaziText = Markazi_Text({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-markazi-text",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <div
      className={`${plusJakartaSans.variable} ${fraunces.variable} ${markaziText.variable} ${vazirmatn.variable} font-sans`}
    >
      <LanguageProvider>
        <ToastProvider>
          <CartProvider>
            <Layout>
              <Component {...pageProps} />
            </Layout>
          </CartProvider>
        </ToastProvider>
      </LanguageProvider>
    </div>
  );
}
