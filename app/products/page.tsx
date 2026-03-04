import Link from "next/link";
import Image from "next/image";
import { products } from "../data/products";
import Reveal from "../components/Reveal";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function ProductsPage() {
  return (
    <div>
      <Reveal>
        <h1 className="text-4xl font-semibold tracking-tight text-black">Каталог</h1>
        <p className="mt-2 text-sm text-black/60">
          Цена указана «от». Нажмите «Подробнее», чтобы открыть страницу товара.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.id} delayMs={80 * i}>
            <div
              className="
                group overflow-hidden rounded-[28px]
                border border-black/10
                bg-white/65 backdrop-blur-xl
                shadow-[0_10px_30px_rgba(0,0,0,0.06)]
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(0,0,0,0.12)]
              "
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full bg-black/[0.03]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.05]"
                  priority={i === 0}
                />

                {/* subtle “shine” */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                  <div className="absolute -left-1/2 top-0 h-full w-1/2 rotate-12 bg-white/25 blur-2xl" />
                </div>

                {p.badge && (
                  <div className="absolute left-4 top-4 rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-black shadow-sm backdrop-blur">
                    {p.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-xl font-semibold text-black">{p.name}</h2>

                <p className="mt-2 text-sm text-black/65 line-clamp-2">
                  {p.description}
                </p>

                <div className="mt-4 text-sm font-semibold text-black">
                  От {money(p.fromPrice)}
                </div>

                <div className="mt-5">
                  <Link
                    href={`/products/${p.id}`}
                    className="
                      inline-flex items-center justify-center rounded-full
                      bg-[#0071E3] px-5 py-2 text-sm font-semibold text-white
                      transition hover:opacity-95 active:scale-[0.98]
                    "
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}