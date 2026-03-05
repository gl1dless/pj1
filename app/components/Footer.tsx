import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-5 border-t border-gray-200 text-gray-500">
      <div className="mx-auto max-w-6xl px-6 py-6 grid gap-10 md:grid-cols-3">

        {/* Company */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3">
            MyCompany
          </h3>

          <p className="text-sm leading-relaxed">
            Официальный сайт компании. 
          </p>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3">
            Контакты
          </h3>

          <div className="space-y-2 text-sm">
            <p> +7 (999) 123-45-67</p>
            <p> info@company.ru</p>
            <p> Москва, Россия</p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3">
            Навигация
          </h3>

          <div className="flex flex-col gap-2 text-sm">
            <Link href="/" className="hover:text-black transition">
              Главная
            </Link>

            <Link href="/products" className="hover:text-black transition">
              Каталог
            </Link>

            <Link href="/about" className="hover:text-black transition">
              О компании
            </Link>

            <Link href="/contact" className="hover:text-black transition">
              Контакты
            </Link>
          </div>
        </div>
      </div>

      {/* bottom */}
      <div className="border-t border-gray-200 text-center text-sm text-gray-400 py-6">
        © {new Date().getFullYear()} MyCompany. All rights reserved.
      </div>
    </footer>
  );
}