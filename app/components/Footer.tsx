export default function Footer() {
  return (
    <footer className="mt-20 pb-6 text-gray-500">
      {/* line */}
      <div className="mx-auto max-w-5xl border-t border-gray-500 mb-10"></div>

      <div className="mx-auto max-w-6xl px-6 grid gap-10 md:grid-cols-3">
        
        {/* Company */}
        <div>
          <h3 className="font-semibold text-gray-500">My Company</h3>
          <p className="mt-2 text-sm">
            Официальный сайт компании. Мы занимаемся продажей качественных
            товаров и работаем по всей стране.
          </p>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="font-semibold text-gray-500">Контакты</h3>
          <div className="mt-2 text-sm space-y-1">
            <p>Телефон: +7 (999) 123-45-67</p>
            <p>Email: info@company.ru</p>
            <p>Адрес: Москва, Россия</p>
          </div>
        </div>

      </div>

      {/* copyright */}
      <p className="text-center text-sm text-gray-500 mt-12">
        © {new Date().getFullYear()} My Company. All rights reserved.
      </p>
    </footer>
  );
}