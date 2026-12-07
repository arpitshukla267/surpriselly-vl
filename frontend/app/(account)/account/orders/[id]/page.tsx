export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <main className="min-h-[60vh] px-6 py-12">
      <h1 className="text-3xl font-semibold">Order {id}</h1>
    </main>
  );
}