import {
  commentsFa,
  grindsFa,
  milksFa,
  productsFa,
  servicesFa,
  sizesFa,
} from "@/data/catalogFa";

export function localizeProduct(product, locale) {
  if (!product || locale !== "fa") return product;
  const fa = productsFa[product.id];
  if (!fa) return product;
  return { ...product, ...fa };
}

export function localizeService(service, locale) {
  if (!service || locale !== "fa") return service;
  const fa = servicesFa[service.id];
  if (!fa) return service;
  return { ...service, ...fa };
}

export function localizeComment(comment, locale) {
  if (!comment || locale !== "fa") return comment;
  const fa = commentsFa[comment.id];
  if (!fa) return comment;
  return { ...comment, ...fa };
}

export function localizeOptionLabel(group, option, locale) {
  if (!option || locale !== "fa") return option?.label || "";
  if (group === "size") return sizesFa[option.id] || option.label;
  if (group === "milk") return milksFa[option.id] || option.label;
  if (group === "grind") return grindsFa[option.id] || option.label;
  return option.label;
}
