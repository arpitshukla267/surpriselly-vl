import Hero from "@/components/common/Hero";
import ShopByOccasion from "@/components/common/ShopByOccasion";
import BestsellingHampers from "@/components/common/BestsellingHampers";
import AllProducts from "@/components/common/AllProducts";
import GiftShopEssentials from "@/components/common/GiftShopEssentials";
import ShopByCategory from "@/components/common/ShopByCategory";
import ShopByRecipient from "@/components/common/ShopByRecipient";
import AlmostSoldOutSection from "@/components/common/AlmostSoldOutSection";
import TrendingGiftsSection from "@/components/common/TrendingGiftsSection";

const stockById = {
  "your-product-id-1": 2,
  "your-product-id-2": 7,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ShopByOccasion />
      <AlmostSoldOutSection />
      <TrendingGiftsSection />
      <ShopByRecipient />
      <BestsellingHampers />
      <AllProducts />
      <GiftShopEssentials />
      <ShopByCategory />
    </>
  );
}
