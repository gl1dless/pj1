export default function AboutPage() {
  return (
    <div>
      <h1 className="text-4xl font-semibold tracking-tight">О компании</h1>
      <p className="mt-3 max-w-3xl text-black/70">
        MyCompany — официальный сайт компании. Мы поставляем качественные товары и
        помогаем подобрать решение под ваши задачи.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { t: "Качество", d: "Проверенные материалы и контроль на каждом этапе." },
          { t: "Сервис", d: "Консультация и поддержка до и после заказа." },
          { t: "Надёжность", d: "Прозрачные условия и понятная коммуникация." },
        ].map((x) => (
          <div
            key={x.t}
            className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur-xl shadow-sm"
          >
            <div className="text-base font-semibold">{x.t}</div>
            <div className="mt-2 text-sm text-black/70">{x.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}