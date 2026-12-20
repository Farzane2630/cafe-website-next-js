import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { readStorage, writeStorage } from "@/lib/storage";
import { generateOrderCode } from "@/lib/format";
import { useToast } from "./ToastContext";
import { useLanguage } from "./LanguageContext";

const CART_KEY = "rr_cart_v1";
const SAVED_KEY = "rr_saved_v1";
const ORDERS_KEY = "rr_orders_v1";
const RESERVATIONS_KEY = "rr_reservations_v1";

const PROMO_CODES = {
  RITUAL15: {
    en: "15% off welcome offer",
    fa: "۱۵٪ تخفیف خوشامدگویی",
    rate: 0.15,
  },
  COBBLE10: {
    en: "10% off neighborhood reward",
    fa: "۱۰٪ تخفیف ویژه محله",
    rate: 0.1,
  },
};

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { showToast } = useToast();
  const { dict, locale } = useLanguage();
  const [hydrated, setHydrated] = useState(false);
  const [items, setItems] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [orders, setOrders] = useState([]);
  const [savedReservations, setSavedReservations] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  useEffect(() => {
    setItems(readStorage(CART_KEY, []));
    setSavedIds(readStorage(SAVED_KEY, []));
    setOrders(readStorage(ORDERS_KEY, []));
    setSavedReservations(readStorage(RESERVATIONS_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(CART_KEY, items);
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(SAVED_KEY, savedIds);
  }, [savedIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(ORDERS_KEY, orders);
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(RESERVATIONS_KEY, savedReservations);
  }, [savedReservations, hydrated]);

  const addItem = useCallback(
    (product, quantity = 1, variant = {}) => {
      const variantKey = [
        product.id,
        variant.sizeLabel || "Standard",
        variant.extraLabel || "",
      ].join("__");

      const unitPrice = Number(variant.unitPrice ?? product.price);

      setItems((prev) => {
        const existing = prev.find((item) => item.key === variantKey);
        if (existing) {
          return prev.map((item) =>
            item.key === variantKey
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            key: variantKey,
            id: product.id,
            title: product.title,
            img: product.img,
            unitPrice,
            sizeLabel: variant.sizeLabel || "Standard",
            extraLabel: variant.extraLabel || "",
            quantity,
          },
        ];
      });

      showToast(dict.toasts.added(product.title));
    },
    [showToast, dict]
  );

  const updateQuantity = useCallback((key, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: nextQty } : item
      )
    );
  }, []);

  const removeItem = useCallback(
    (key) => {
      setItems((prev) => prev.filter((item) => item.key !== key));
      showToast(dict.toasts.removed, "neutral");
    },
    [showToast, dict]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode("");
  }, []);

  const toggleSaved = useCallback(
    (id, title) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        if (exists) {
          showToast(dict.toasts.unsaved(title), "neutral");
          return prev.filter((saved) => saved !== id);
        }
        showToast(dict.toasts.saved(title));
        return [...prev, id];
      });
    },
    [showToast, dict]
  );

  const applyPromoCode = useCallback(
    (code) => {
      const normalized = (code || "").trim().toUpperCase();
      if (!normalized) {
        setPromoCode("");
        return { ok: true, message: dict.cart.promoCleared };
      }
      if (!PROMO_CODES[normalized]) {
        return {
          ok: false,
          message: dict.cart.promoInvalid,
        };
      }
      setPromoCode(normalized);
      const label = PROMO_CODES[normalized][locale] || PROMO_CODES[normalized].en;
      showToast(dict.toasts.promoApplied(normalized, label));
      return { ok: true, message: label };
    },
    [showToast, dict, locale]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + Number(item.unitPrice) * Number(item.quantity),
        0
      ),
    [items]
  );

  const discountRate = PROMO_CODES[promoCode]?.rate || 0;
  const discountAmount = useMemo(
    () => Number((subtotal * discountRate).toFixed(2)),
    [subtotal, discountRate]
  );
  const total = useMemo(
    () => Math.max(0, Number((subtotal - discountAmount).toFixed(2))),
    [subtotal, discountAmount]
  );
  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const placeDemoOrder = useCallback(
    (customer) => {
      const receipt = {
        orderId: generateOrderCode(),
        createdAt: new Date().toISOString(),
        customerName: customer.name,
        fulfillment: customer.fulfillment,
        items: [...items],
        subtotal,
        discountAmount,
        promoCode: promoCode || null,
        total,
      };
      setOrders((prev) => [receipt, ...prev.slice(0, 9)]);
      setItems([]);
      setPromoCode("");
      return receipt;
    },
    [items, subtotal, discountAmount, promoCode, total]
  );

  const addReservationRecord = useCallback((record) => {
    setSavedReservations((prev) => [record, ...prev.slice(0, 9)]);
  }, []);

  const cancelReservationRecord = useCallback(
    (id) => {
      setSavedReservations((prev) => prev.filter((item) => item.id !== id));
      showToast(dict.toasts.resCancelled, "neutral");
    },
    [showToast, dict]
  );

  const promoMeta = promoCode && PROMO_CODES[promoCode]
    ? { label: PROMO_CODES[promoCode][locale] || PROMO_CODES[promoCode].en }
    : null;

  const value = {
    hydrated,
    items,
    itemCount,
    subtotal,
    discountAmount,
    promoCode,
    promoMeta,
    total,
    savedIds,
    orders,
    savedReservations,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    toggleSaved,
    applyPromoCode,
    placeDemoOrder,
    addReservationRecord,
    cancelReservationRecord,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
