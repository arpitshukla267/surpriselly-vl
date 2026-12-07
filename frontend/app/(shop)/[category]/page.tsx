import { notFound } from "next/navigation";
import ProductListing from "@/components/product/ProductListing";
import { CATEGORIES } from "@/features/products/services/categories";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.id }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: categorySlug } = await params;
  const category = CATEGORIES.find((item) => item.id === categorySlug);

  if (!category) {
    notFound();
  }

  return (
    <ProductListing
      title={category.label}
      lockedCategoryId={category.id}
    />
  );
}
