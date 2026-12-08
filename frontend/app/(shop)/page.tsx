import Hero from "@/components/common/Hero";
import ShopByOccasion from "@/components/common/ShopByOccasion";
import BestsellingHampers from "@/components/common/BestsellingHampers";
import AllProducts from "@/components/common/AllProducts";
import GiftShopEssentials from "@/components/common/GiftShopEssentials";
import ShopByCategory from "@/components/common/ShopByCategory";
import ShopByRecipient from "@/components/common/ShopByRecipient";
import AlmostSoldOutSection from "@/components/common/AlmostSoldOutSection";
import TrendingGiftsSection from "@/components/common/TrendingGiftsSection";
import ShopByBudget from "@/components/common/ShopByBudget";
import BigCelebrations from "@/components/common/BigCelebrations";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ShopByOccasion />
      <AlmostSoldOutSection />
      <TrendingGiftsSection />
      <ShopByRecipient />
      <BestsellingHampers />
      <ShopByBudget />
      <AllProducts className="order-first md:order-none" />
      <GiftShopEssentials />
      <BigCelebrations />
      <ShopByCategory />
    </div>
  );
}
