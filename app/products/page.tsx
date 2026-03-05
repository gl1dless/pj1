import Image from "next/image";
import Link from "next/link";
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
    <div className="mx-auto max-w-6xl px-6 pt-10 pb-20 md:pt-14 md:pb-24">
      <Reveal>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-black">
          Каталог
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-black/60">
          Выберите товар и откройте подробную страницу. Цена указана «от».
        </p>
      </Reveal>

      {/* Grid */}
      <div className="mt-10 md:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.id} delayMs={70 * i}>
            <article
              className="
                group h-full overflow-hidden rounded-[28px]
                border border-black/10 bg-white
                shadow-[0_10px_30px_rgba(0,0,0,0.06)]
                transition-transform duration-300 ease-out
                hover:-translate-y-0.5
              "
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full bg-black/[0.03]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  priority={i < 2}
                />

                {p.badge ? (
                  <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-black shadow-sm backdrop-blur">
                    {p.badge}
                  </div>
                ) : null}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-semibold text-black">{p.name}</h2>

                <p className="mt-2 text-sm text-black/65 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>

                <div className="mt-4 text-sm font-semibold text-black">
                  От {money(p.fromPrice)}
                </div>

                {/* Button pinned to bottom */}
                <div className="mt-auto pt-5">
                  <Link
                    href={`/products/${p.id}`}
                    className="
                      inline-flex w-full items-center justify-center
                      rounded-full bg-[#0071E3]
                      px-5 py-2.5 text-sm font-semibold text-white
                      transition hover:opacity-95 active:scale-[0.98]
                    "
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Bottom note */}
      <Reveal delayMs={120}>
        <div className="mt-14 rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur-xl text-sm text-black/70">
          Не нашли нужное?{" "}
          <Link href="/contact" className="text-black underline underline-offset-4">
            Напишите нам
          </Link>{" "}
          — поможем подобрать.
        </div>
      </Reveal>
    </div>
  );
}