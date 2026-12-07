import { notFound } from "next/navigation";
import ProductListing from "@/components/product/ProductListing";
import { PRODUCT_ATTRIBUTES } from "@/features/products/services/attributes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PRODUCT_ATTRIBUTES.occasion.values.map((occasion) => ({
    slug: occasion.id,
  }));
}

export default async function OccasionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const occasion = PRODUCT_ATTRIBUTES.occasion.values.find(
    (item) => item.id === slug,
  );

  if (!occasion) {
    notFound();
  }

  return (
    <ProductListing
      title={`${occasion.label} Gifts`}
      lockedOccasionId={occasion.id}
    />
  );
}
