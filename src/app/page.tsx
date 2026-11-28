import Hero from "@/components/sections/Hero";
import ShopByOccasion from "@/components/sections/ShopByOccasion";
import BestsellingHampers from "@/components/sections/BestsellingHampers";
import AllProducts from "@/components/sections/AllProducts";
import GiftShopEssentials from "@/components/sections/GiftShopEssentials";
import ShopByCategory from "@/components/sections/ShopByCategory";


export default function HomePage() {
  return (
    <>
      <Hero />
      <ShopByOccasion />
      <BestsellingHampers />
      <AllProducts />
      <GiftShopEssentials />
      <ShopByCategory />
    </>
  );
}
