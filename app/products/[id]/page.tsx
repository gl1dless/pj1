import Link from "next/link";
import Image from "next/image";
import { products } from "../../data/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div>
        <h1>Product not found</h1>
        <Link href="/products">← Back</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="overflow-hidden rounded-[28px] border border-black/10 bg-black/[0.03]">
        <div className="relative aspect-[4/3]">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
      </div>

      <div>
        <Link href="/products" className="text-sm text-black/60 hover:underline">
          ← Назад в каталог
        </Link>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{product.name}</h1>
        <p className="mt-3 text-black/70">{product.description}</p>

        <div className="mt-5 text-lg font-semibold">От {money(product.fromPrice)}</div>

        <Link
          href="/contact"
          className="mt-6 inline-flex rounded-full bg-black px-5 py-2 text-sm font-semibold text-white hover:opacity-90 active:scale-[0.98]"
        >
          Оставить заявку
        </Link>
      </div>
    </div>
  );
}