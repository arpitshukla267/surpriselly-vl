import { Suspense } from "react";
import {
  isProductCollectionId,
  PRICE_OPTIONS,
  PRODUCT_ATTRIBUTES,
  PRODUCT_COLLECTIONS,
  RATING_OPTIONS,
  SORT_OPTIONS,
  type ProductAttributeId,
  type ProductCollectionId,
} from "@/features/products/services/attributes";
import { CATEGORIES } from "@/features/products/services/categories";
import { PRODUCTS } from "@/features/products/services/products";
import { SUBCATEGORIES } from "@/features/products/services/subcategories";
import ProductListing from "@/components/product/ProductListing";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductsPageContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const requestedCategory = firstValue(params.category);
  const category = CATEGORIES.find((item) => item.id === requestedCategory);
  const requestedSubcategory = firstValue(params.subcategory);
  const matchingSubcategory = SUBCATEGORIES.find(
    (item) =>
      item.id === requestedSubcategory &&
      (!category || item.categoryId === category.id),
  );
  const resolvedCategory =
    category ??
    CATEGORIES.find((item) => item.id === matchingSubcategory?.categoryId);

  const initialAttributes: Partial<Record<ProductAttributeId, string>> = {};
  for (const attributeId of Object.keys(
    PRODUCT_ATTRIBUTES,
  ) as ProductAttributeId[]) {
    const value = firstValue(params[attributeId]);
    const option = PRODUCT_ATTRIBUTES[attributeId].values.find(
      (item) => item.id === value,
    );
    if (option) initialAttributes[attributeId] = option.id;
  }

  const requestedCollection = firstValue(params.collection);
  const collectionId: ProductCollectionId | undefined =
    requestedCollection && isProductCollectionId(requestedCollection)
      ? requestedCollection
      : undefined;
  const requestedPriceIndex = firstValue(params.price);
  const priceIndex = PRICE_OPTIONS.findIndex(
    (_, index) => String(index) === requestedPriceIndex,
  );
  const requestedRating = firstValue(params.rating);
  const rating = RATING_OPTIONS.find(
    (option) => String(option.value) === requestedRating,
  );
  const requestedSort = firstValue(params.sort);
  const sort = SORT_OPTIONS.find((option) => option.value === requestedSort);
  const requestedBrand = firstValue(params.brand);
  const brand = PRODUCTS.some((product) => product.brand === requestedBrand)
    ? requestedBrand
    : undefined;

  const requestedMaxPrice = Number(firstValue(params.maxPrice));
  const initialMaxPrice =
    Number.isFinite(requestedMaxPrice) && requestedMaxPrice > 0
      ? requestedMaxPrice
      : undefined;

  const occasion = PRODUCT_ATTRIBUTES.occasion.values.find(
    (item) => item.id === initialAttributes.occasion,
  );
  const recipient = PRODUCT_ATTRIBUTES.recipient.values.find(
    (item) => item.id === initialAttributes.recipient,
  );
  const title =
    (initialMaxPrice && `Gifts under ₹${initialMaxPrice.toLocaleString("en-IN")}`) ||
    (collectionId && PRODUCT_COLLECTIONS[collectionId].label) ||
    (occasion && `${occasion.label} Gifts`) ||
    (recipient && `Gifts ${recipient.label.toLowerCase()}`) ||
    resolvedCategory?.label ||
    "Shop all gifts";
  const description =
    (collectionId && PRODUCT_COLLECTIONS[collectionId].description) ||
    `Explore thoughtful gifts${resolvedCategory ? ` in ${resolvedCategory.label.toLowerCase()}` : ""}. Refine by occasion, recipient, delivery, price, and more.`;

  return (
    <ProductListing
      title={title}
      description={description}
      initialCategoryId={resolvedCategory?.id}
      initialSubcategoryId={matchingSubcategory?.id}
      initialAttributes={initialAttributes}
      initialCollectionId={collectionId}
      initialQuery={firstValue(params.q)}
      initialMaxPrice={initialMaxPrice}
    />
  );
}

function ProductsLoading() {
  return (
    <main className="min-h-screen bg-neutral-50 px-5 py-12 sm:px-8 lg:px-10">
      <div
        role="status"
        className="mx-auto max-w-[1536px] rounded-3xl bg-white px-6 py-16 text-center text-neutral-600 shadow-sm"
      >
        Loading gifts...
      </div>
    </main>
  );
}
