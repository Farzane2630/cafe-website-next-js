const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatNumber(value, locale = "en") {
  if (locale === "fa") return toPersianDigits(value);
  return String(value);
}

export function formatPrice(value, locale = "en") {
  const num = Number(value) || 0;
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);

  if (locale === "fa") {
    return `${toPersianDigits(formatted.replace("$", ""))} دلار`;
  }
  return formatted;
}

export function getDiscountedPrice(price, off) {
  if (!off || off <= 0) return Number(price) || 0;
  return Number((price - (price * off) / 100).toFixed(2));
}

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function generateOrderCode() {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `RR-${suffix}`;
}
