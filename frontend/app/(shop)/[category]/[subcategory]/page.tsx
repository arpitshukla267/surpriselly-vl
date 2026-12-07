import { notFound } from "next/navigation";
import ProductListing from "@/components/product/ProductListing";
import { CATEGORIES } from "@/features/products/services/categories";
import { SUBCATEGORIES } from "@/features/products/services/subcategories";

type PageProps = {
  params: Promise<{ category: string; subcategory: string }>;
};

export function generateStaticParams() {
  return SUBCATEGORIES.map((sub) => ({
    category: sub.categoryId,
    subcategory: sub.id,
  }));
}

export default async function SubcategoryPage({ params }: PageProps) {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const category = CATEGORIES.find((item) => item.id === categorySlug);

  if (!category) {
    notFound();
  }

  const subcategory = SUBCATEGORIES.find(
    (item) =>
      item.id === subcategorySlug && item.categoryId === category.id,
  );

  if (!subcategory) {
    notFound();
  }

  return (
    <ProductListing
      title={subcategory.label}
      lockedCategoryId={category.id}
      lockedSubcategoryId={subcategory.id}
    />
  );
}
