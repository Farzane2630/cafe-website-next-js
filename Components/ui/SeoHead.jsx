import React from "react";
import Head from "next/head";
import { useLanguage } from "@/context/LanguageContext";

export default function SeoHead({
  title,
  description,
  image = "/images/hero-cafe.jpg",
}) {
  const { dict } = useLanguage();
  const metaDesc = description || dict.footer.tagline;
  const fullTitle = title ? `${title} | ${dict.brand}` : dict.brand;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}
