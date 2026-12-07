import { notFound } from "next/navigation";
import StoreView from "@/components/store/StoreView";
import { getVendorBySlug, VENDORS } from "@/features/vendors/services/vendors";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return VENDORS.map((vendor) => ({ slug: vendor.slug }));
}

export default async function VendorStorePage({ params }: PageProps) {
  const { slug } = await params;
  const vendor = getVendorBySlug(slug);

  if (!vendor) {
    notFound();
  }

  return <StoreView vendor={vendor} />;
}
