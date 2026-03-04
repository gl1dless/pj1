const FAQ = [
  { q: "Как оформить заказ?", a: "Выберите товар и свяжитесь с нами через страницу “Контакты”." },
  { q: "Оплата онлайн есть?", a: "Нет, оплата онлайн не используется. Уточняйте условия у менеджера." },
  { q: "Доставка есть?", a: "Да, варианты доставки зависят от региона. Подробности — в контактах." },
];

export default function FaqPage() {
  return (
    <div>
      <h1 className="text-4xl font-semibold tracking-tight">FAQ</h1>
      <p className="mt-3 max-w-3xl text-black/70">
        Ответы на частые вопросы.
      </p>

      <div className="mt-8 grid gap-4">
        {FAQ.map((x) => (
          <div
            key={x.q}
            className="rounded-3xl border border-black/10 bg-white/70 p-6 backdrop-blur-xl shadow-sm"
          >
            <div className="text-base font-semibold">{x.q}</div>
            <div className="mt-2 text-sm text-black/70">{x.a}</div>
          </div>
        ))}
      </div>
    </div>
  );
}