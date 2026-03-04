export default function PrivacyPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-4xl font-semibold tracking-tight">Политика конфиденциальности</h1>
      <p className="mt-3 text-black/70">
        Мы уважаем вашу конфиденциальность. Эта страница описывает, какие данные
        могут собираться и как они используются.
      </p>

      <div className="mt-8 space-y-6 text-sm text-black/70">
        <section>
          <h2 className="text-base font-semibold text-black">Какие данные</h2>
          <p className="mt-2">
            Контактные данные, которые вы отправляете через формы (имя, телефон, email),
            а также технические данные (например, cookies) для работы сайта.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-black">Зачем</h2>
          <p className="mt-2">
            Для связи с вами, обработки запросов и улучшения качества сервиса.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-black">Контакты</h2>
          <p className="mt-2">
            По вопросам обработки данных: info@company.ru
          </p>
        </section>
      </div>
    </div>
  );
}