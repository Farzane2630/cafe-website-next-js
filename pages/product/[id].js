import ProductDetailView from "@/Components/product/ProductDetailView";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";
import { localizeProduct } from "@/lib/localize";
import { comments, menu } from "@/data/catalog";

export default function ProductPage({ product, productComments, relatedProducts }) {
  const { locale } = useLanguage();
  const localized = localizeProduct(product, locale);

  return (
    <>
      <SeoHead
        title={localized.title}
        description={localized.desc}
        image={product.img}
      />
      <ProductDetailView
        product={product}
        initialComments={productComments}
        relatedProducts={relatedProducts}
      />
    </>
  );
}

export async function getStaticPaths() {
  const paths = menu.map((product) => ({
    params: {
      id: String(product.id),
    },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps(context) {
  const id = Number(context.params?.id);
  const product = menu.find((item) => item.id === id);

  if (!product) {
    return { notFound: true };
  }

  const productComments = comments.filter((item) => item.productID === id);
  const relatedProducts = menu
    .filter((item) => item.id !== id)
    .sort((a, b) => Number(a.type === product.type) - Number(b.type === product.type))
    .slice(0, 3);

  return {
    props: {
      product,
      productComments,
      relatedProducts,
    },
    revalidate: 60 * 60 * 12,
  };
}
