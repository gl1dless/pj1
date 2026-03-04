export default function ContactPage() {
  return (
    <div>
      <h1 className="text-4xl font-semibold tracking-tight">Контакты</h1>
      <p className="mt-3 max-w-3xl text-black/70">
        Напишите нам — ответим в ближайшее время. Можно указать товар и задачу.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Contact card */}
        <div className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur-xl shadow-sm">
          <h2 className="text-lg font-semibold">Контактная информация</h2>
          <div className="mt-4 space-y-2 text-sm text-black/70">
            <div>📞 Телефон: +7 (999) 123-45-67</div>
            <div>✉️ Email: info@company.ru</div>
            <div>📍 Адрес: Москва, Россия</div>
            <div className="pt-2">
              <span className="font-semibold text-black">График:</span>{" "}
              Пн–Пт 10:00–19:00
            </div>
          </div>
        </div>

        {/* Form card */}
        <form className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur-xl shadow-sm">
          <h2 className="text-lg font-semibold">Оставить заявку</h2>

          <div className="mt-4 grid gap-3">
            <input
              className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30"
              placeholder="Имя"
            />
            <input
              className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30"
              placeholder="Телефон или Email"
            />
            <input
              className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30"
              placeholder="Интересующий товар (необязательно)"
            />
            <textarea
              className="min-h-[120px] rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30"
              placeholder="Сообщение"
            />
          </div>

          <button
            type="button"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-[#0071E3] px-6 py-3 text-sm font-semibold text-white hover:opacity-95 active:scale-[0.98]"
          >
            Отправить
          </button>

          <p className="mt-3 text-xs text-black/50">
            Нажимая “Отправить”, вы соглашаетесь с обработкой персональных данных.
          </p>
        </form>
      </div>
    </div>
  );
}