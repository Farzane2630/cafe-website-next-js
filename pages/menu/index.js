import PageHeader from "@/Components/layout/PageHeader";
import MenuExplorer from "@/Components/menu/MenuExplorer";
import SeoHead from "@/Components/ui/SeoHead";
import { useLanguage } from "@/context/LanguageContext";
import { menu } from "@/data/catalog";

export default function MenuPage({ products }) {
  const { dict } = useLanguage();
  const m = dict.menu;

  return (
    <>
      <SeoHead title={m.pageTitle} description={m.pageSubtitle} />
      <PageHeader
        title={m.pageTitle}
        breadcrumb={m.breadcrumb}
        subtitle={m.pageSubtitle}
      />
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <MenuExplorer products={products} />
      </section>
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      products: menu,
    },
    revalidate: 60 * 60 * 12,
  };
}
