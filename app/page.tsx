"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 space-y-32">

      {/* SECTION 1 */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-16 items-center"
      >

        {/* image */}
        <div className="relative w-full h-[420px] overflow-hidden rounded-2xl">
          <Image
            src="/images/section1.jpg"
            alt="product"
            fill
            className="object-cover hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
        </div>

        {/* text */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            Качество и стиль
          </h2>

          <p className="text-gray-600 text-lg mb-6">
            Мы предлагаем современные и качественные товары,
            которые сочетают в себе дизайн, удобство и долговечность.
          </p>

          <button className="bg-black text-white px-6 py-3 rounded-full hover:opacity-80 transition">
            Подробнее
          </button>
        </div>

      </motion.section>


      {/* SECTION 2 */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-16 items-center"
      >

        {/* text */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            Современные технологии
          </h2>

          <p className="text-gray-600 text-lg mb-6">
            Мы используем лучшие материалы и современные технологии
            производства, чтобы каждый товар служил вам долго.
          </p>

          <button className="bg-black text-white px-6 py-3 rounded-full hover:opacity-80 transition">
            Узнать больше
          </button>
        </div>

        {/* image */}
        <div className="relative w-full h-[420px] overflow-hidden rounded-2xl">
          <Image
            src="/images/section2.jpg"
            alt="technology"
            fill
            className="object-cover hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
        </div>

      </motion.section>

    </main>
  );
}