import { Suspense } from "react";
import { notFound } from "next/navigation";
import CollectionView from "@/components/collection/CollectionView";
import {
  isProductCollectionId,
  PRODUCT_COLLECTIONS,
} from "@/features/products/services/attributes";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ filter?: string }>;
};

export function generateStaticParams() {
  return Object.keys(PRODUCT_COLLECTIONS).map((slug) => ({ slug }));
}

export default function CollectionDetailPage({
  params,
  searchParams,
}: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center bg-[#F7F5EF] text-sm text-neutral-600">
          Loading collection...
        </div>
      }
    >
      <CollectionDetailContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CollectionDetailContent({ params, searchParams }: PageProps) {
  const { slug } = await params;
  if (!isProductCollectionId(slug)) {
    notFound();
  }

  const { filter } = await searchParams;
  const lowStockOnly = filter === "almost-sold-out";

  return <CollectionView collectionId={slug} lowStockOnly={lowStockOnly} />;
}
