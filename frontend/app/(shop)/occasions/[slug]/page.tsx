import { notFound } from "next/navigation";
import ProductListing from "@/components/product/ProductListing";
import { OCCASIONS } from "@/features/products/services/occasions";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return OCCASIONS.map((occasion) => ({
    slug: occasion.id,
  }));
}

export default async function OccasionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const occasion = OCCASIONS.find((item) => item.id === slug);

  if (!occasion) {
    notFound();
  }

  return (
    <ProductListing
      title={`${occasion.label} Gifts`}
      lockedOccasionId={occasion.id}
      showOccasionStrip
    />
  );
}
