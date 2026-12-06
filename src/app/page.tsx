import { Hero } from "@/components/home/hero";
import { DishMarquee } from "@/components/home/dish-marquee";
import { PopularDishes } from "@/components/home/popular-dishes";
import { SignatureDish } from "@/components/home/signature-dish";
import { MenuCta } from "@/components/home/menu-cta";
import { BranchesPreview } from "@/components/home/branches-preview";
import { Catering } from "@/components/home/catering";
import { Testimonials } from "@/components/home/testimonials";
import { Invite } from "@/components/home/invite";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DishMarquee />
      <PopularDishes />
      <SignatureDish />
      <MenuCta />
      <BranchesPreview />
      <Catering />
      <Testimonials />
      <Invite />
    </>
  );
}
