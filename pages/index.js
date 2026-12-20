import HeroSection from "@/Components/home/HeroSection";
import RoastLedgerSection from "@/Components/home/RoastLedgerSection";
import FeaturedMenuSection from "@/Components/home/FeaturedMenuSection";
import CraftStorySection from "@/Components/home/CraftStorySection";
import TestimonialsSection from "@/Components/home/TestimonialsSection";
import SeoHead from "@/Components/ui/SeoHead";
import { comments, menu } from "@/data/catalog";

export default function Home({ products, reviews }) {
  return (
    <>
      <SeoHead />
      <HeroSection />
      <RoastLedgerSection />
      <FeaturedMenuSection products={products} />
      <CraftStorySection />
      <TestimonialsSection comments={reviews} />
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      products: menu,
      reviews: comments,
    },
    revalidate: 60 * 60 * 12,
  };
}
