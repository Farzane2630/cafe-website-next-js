import PageHeader from "@/Components/layout/PageHeader";
import MenuExplorer from "@/Components/menu/MenuExplorer";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";
import { menu } from "@/data/catalog";

export default function SearchPage({ products, initialQuery }) {
  const { dict } = useLanguage();
  const s = dict.pages.search;

  return (
    <>
      <SeoHead title={s.title(initialQuery)} description={s.subtitle} />
      <PageHeader
        title={s.title(initialQuery)}
        breadcrumb={s.breadcrumb}
        subtitle={s.subtitle}
      />
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <MenuExplorer products={products} initialQuery={initialQuery} />
      </section>
    </>
  );
}

export async function getServerSideProps(context) {
  const rawQuery = context.query?.q;
  const initialQuery = typeof rawQuery === "string" ? rawQuery : "";

  return {
    props: {
      products: menu,
      initialQuery,
    },
  };
}
