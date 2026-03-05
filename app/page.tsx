"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SplitSection({
  title,
  text,
  imgSrc,
  imgAlt,
  reverse = false,
  ctaLabel = "Подробнее",
  ctaHref = "/products",
}: {
  title: string;
  text: string;
  imgSrc: string;
  imgAlt: string;
  reverse?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={[
        "grid items-center gap-10 md:gap-16",
        "md:grid-cols-2",
        reverse ? "md:[&>*:first-child]:order-2" : "",
      ].join(" ")}
    >
      {/* Image */}
      <div className="relative w-full h-[260px] sm:h-[320px] md:h-[420px] overflow-hidden rounded-2xl">
        <Image
          src={imgSrc}
          alt={imgAlt}
          fill
          priority={false}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
        />
      </div>

      {/* Text */}
      <div className="text-center md:text-left">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          {title}
        </h2>

        <p className="mt-4 text-base sm:text-lg text-black/70 leading-relaxed">
          {text}
        </p>

        <div className="mt-7 flex justify-center md:justify-start">
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:opacity-90 active:scale-[0.98] transition"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pt-10 pb-20 md:pt-16 md:pb-24">
      {/* HERO */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-center md:text-left"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
          MyCompany
        </h1>
        <p className="mt-4 max-w-2xl mx-auto md:mx-0 text-base sm:text-lg text-black/70 leading-relaxed">
          Официальный сайт. Каталог товаров, подробные страницы и удобная связь с
          нами.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full bg-[#0071E3] px-6 py-3 text-sm font-semibold text-white hover:opacity-95 active:scale-[0.98] transition"
          >
            Перейти в каталог
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-black/5 active:scale-[0.98] transition"
          >
            Связаться
          </Link>
        </div>
      </motion.section>

      {/* BENEFITS */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
        className="mt-12 md:mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {[
          { t: "Официально", d: "Аккуратный дизайн и доверие бренду." },
          { t: "Каталог", d: "Удобный просмотр товаров и страниц." },
          { t: "Поддержка", d: "Быстрая связь через контакты." },
        ].map((x) => (
          <div
            key={x.t}
            className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur-xl shadow-sm"
          >
            <div className="text-base font-semibold">{x.t}</div>
            <div className="mt-2 text-sm text-black/70">{x.d}</div>
          </div>
        ))}
      </motion.section>

      {/* SPLIT SECTIONS */}
      <div className="mt-16 md:mt-24 space-y-16 md:space-y-24">
        <SplitSection
          title="Качество и стиль"
          text="Мы предлагаем современные и качественные товары, которые сочетают в себе дизайн, удобство и долговечность."
          imgSrc="/images/section1.jpg"
          imgAlt="Качество и стиль"
          ctaLabel="Подробнее"
          ctaHref="/products"
        />

        <SplitSection
          title="Современные технологии"
          text="Мы используем лучшие материалы и современные технологии производства, чтобы каждый товар служил вам долго."
          imgSrc="/images/section2.jpg"
          imgAlt="Современные технологии"
          reverse
          ctaLabel="Узнать больше"
          ctaHref="/about"
        />
      </div>

      {/* CTA BOTTOM */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mt-16 md:mt-24 rounded-[32px] border border-black/10 bg-white/70 p-8 md:p-10 backdrop-blur-xl shadow-sm text-center"
      >
        <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Нужна консультация?
        </h3>
        <p className="mt-3 text-black/70 max-w-2xl mx-auto">
          Напишите нам — подскажем по товарам, наличию и условиям.
        </p>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:opacity-90 active:scale-[0.98] transition"
          >
            Перейти в контакты
          </Link>
        </div>
      </motion.section>
    </main>
  );
}