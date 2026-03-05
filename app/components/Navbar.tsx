"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Главная" },
  { href: "/products", label: "Каталог" },
  { href: "/about", label: "О компании" },
  { href: "/contact", label: "Контакты" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-200 bg-white">
  <div className="mx-auto max-w-6xl px-6 h-12 flex items-center gap-8">
    <Link href="/" className="font-semibold text-gray-800">
      MyCompany
    </Link>

    <nav className="hidden md:flex gap-8 text-sm text-gray-500">
      {NAV.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`transition hover:text-black ${
            pathname === item.href ? "text-black font-medium" : ""
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>

    {/* можно справа добавить кнопку */}
    <Link
      href="/contact"
      className="ml-auto inline-flex md:hidden rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700"
    >
      Контакты
    </Link>
  </div>
</header>
  );
}