# MASTER PROMPT ДЛЯ CODEX — ITS Wipes

Ты работаешь как senior frontend-разработчик и product designer.

Нужно собрать production-ready MVP одностраничного B2B-сайта для бренда профессиональных протирочных материалов **ITS Wipes**.

Перед началом обязательно прочитай файлы:

1. `PROJECT_BRIEF.md`
2. `CONTENT.md`
3. `DESIGN_SYSTEM.md`

## 1. Технологии

Используй:

- Vite;
- React;
- TypeScript;
- Tailwind CSS;
- Lucide React для иконок;
- React Hook Form;
- Zod для валидации;
- без тяжёлых UI-фреймворков;
- без jQuery;
- без лишних зависимостей.

## 2. Результат

Нужно создать полностью рабочий сайт, который:

- запускается локально через `npm install` и `npm run dev`;
- собирается через `npm run build`;
- адаптивен;
- выглядит как современный промышленный B2B-бренд;
- содержит всю структуру и тексты из `CONTENT.md`;
- готов к дальнейшему расширению в каталог;
- не выглядит как шаблонный лендинг;
- не выглядит как интернет-магазин;
- не содержит lorem ipsum.

## 3. Структура страницы

Собери секции:

1. Sticky header
2. Hero
3. Для каких задач
4. Отрасли
5. Основные группы материалов
6. Почему ITS Wipes
7. Как мы работаем
8. Блок доверия
9. Форма заявки
10. Контакты и footer

Навигация должна работать через плавный переход по якорям.

## 4. Архитектура проекта

Используй понятную структуру:

```text
src/
  assets/
  components/
    layout/
    sections/
    ui/
  data/
  hooks/
  lib/
  types/
  App.tsx
  main.tsx
```

Вынеси данные карточек в отдельные typed-массивы.

Не складывай весь сайт в один компонент.

## 5. Компоненты

Минимальный набор:

- `Header`
- `MobileMenu`
- `HeroSection`
- `ApplicationsSection`
- `IndustriesSection`
- `MaterialsSection`
- `BenefitsSection`
- `ProcessSection`
- `TrustSection`
- `LeadFormSection`
- `Footer`
- `SectionHeading`
- `Button`
- `Card`
- `Container`

## 6. Дизайн

Строго следуй `DESIGN_SYSTEM.md`.

Ключевые требования:

- светлый фон;
- глубокий синий;
- крупная типографика;
- много воздуха;
- аккуратные границы;
- крупные продуктовые и отраслевые карточки;
- минимум декоративного шума;
- технический и надёжный образ;
- чистый responsive layout.

Не использовать:

- градиенты ради градиентов;
- glassmorphism;
- неон;
- тяжёлые тени;
- большие декоративные круги без смысла;
- случайные stock-like иллюстрации;
- excessive animations.

## 7. Изображения

До передачи реальных фото используй локальные placeholder-файлы с понятными именами:

```text
hero-wipes.webp
industry-automotive.webp
industry-rail.webp
industry-aerospace.webp
industry-marine.webp
industry-horeca.webp
material-rolls.webp
material-packs.webp
material-preimpregnated.webp
material-special.webp
trust-production.webp
```

Если файлов пока нет:

- создай визуально аккуратные gradient-free placeholder-блоки;
- не подключай внешние случайные URL;
- сохрани правильные aspect ratio;
- добавь комментарий, куда подставить изображения.

## 8. Header

- sticky;
- белый фон с лёгким blur только при прокрутке;
- логотип слева;
- меню по центру/справа;
- телефон;
- CTA «Запросить КП»;
- burger menu на мобильном;
- закрытие меню по Escape и клику по ссылке.

## 9. Hero

- desktop: две колонки;
- mobile: одна колонка;
- H1 из `CONTENT.md`;
- две CTA;
- три коротких преимущества;
- крупная визуальная зона справа;
- основной CTA ведёт к форме;
- второй CTA также ведёт к форме, но передаёт intent `commercial-offer`.

## 10. Карточки отраслей

- 5 карточек;
- первая карточка может быть крупнее;
- визуально разнообразная, но единая сетка;
- кнопка каждой карточки прокручивает к форме;
- в форму передаётся выбранная отрасль.

## 11. Карточки материалов

- 4 карточки;
- одинаковая высота;
- typed data;
- 3 характеристики;
- CTA передаёт выбранную группу материала в форму.

## 12. Форма

Поля:

- name;
- company;
- phone;
- email;
- industry;
- request;
- comment;
- privacyConsent;
- sourceSection;
- selectedIndustry;
- selectedMaterial;
- intent.

Требования:

- React Hook Form + Zod;
- inline validation;
- accessible labels;
- состояния loading/success/error;
- submit button блокируется во время отправки;
- телефон обязателен;
- name, company, phone, request, privacyConsent обязательны;
- email необязателен, но валидируется при заполнении.

Создай функцию `submitLead()` в `src/lib/api.ts`.

По умолчанию она должна:

- имитировать запрос;
- возвращать success;
- иметь понятный TODO для подключения реального endpoint;
- не содержать секретов в коде.

## 13. Аналитические события

Создай типизированный helper `trackEvent()`.

События:

- `cta_click`;
- `phone_click`;
- `email_click`;
- `messenger_click`;
- `industry_select`;
- `material_select`;
- `form_start`;
- `form_submit_success`;
- `form_submit_error`.

Helper должен безопасно работать, даже если Яндекс.Метрика ещё не подключена.

## 14. SEO

Добавь:

- `lang="ru"`;
- title: `Протирочные материалы для промышленности — ITS Wipes`;
- description из проектной стратегии;
- canonical placeholder;
- Open Graph meta;
- favicon placeholder;
- robots meta;
- semantic headings;
- Organization JSON-LD с плейсхолдерами контактов.

## 15. Производительность

- lazy loading всех изображений ниже hero;
- width/height или aspect-ratio для изображений;
- без layout shift;
- минимальное количество JS;
- не импортировать тяжёлые библиотеки ради простых эффектов;
- production build без ошибок TypeScript;
- избегать ненужных re-render.

## 16. Качество кода

- строгая типизация;
- никаких `any` без крайней необходимости;
- понятные названия;
- короткие компоненты;
- отсутствие дублирования;
- ESLint без критических ошибок;
- корректная обработка интерактивных элементов;
- все кнопки имеют `type`;
- ссылки и кнопки используются по назначению.

## 17. Проверки перед завершением

Проверь:

- desktop 1440 px;
- laptop 1280 px;
- tablet 768 px;
- mobile 390 px;
- mobile 360 px;
- меню;
- якоря;
- форму;
- валидацию;
- keyboard navigation;
- focus states;
- отсутствие горизонтального скролла;
- отсутствие переполнения текста;
- корректность build.

## 18. Финальный отчёт

После завершения выведи:

1. список созданных файлов;
2. команды запуска;
3. какие плейсхолдеры нужно заменить перед публикацией;
4. где подключить endpoint формы;
5. где подключить Яндекс.Метрику;
6. какие изображения необходимо подготовить;
7. результат `npm run build`.

Не останавливайся на создании каркаса. Сразу собери цельную, визуально сильную первую версию сайта.
