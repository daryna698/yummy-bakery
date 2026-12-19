# Yummy Bakery — Різдвяний каталог солодощів

Вебзастосунок для домашньої кондитерської **Yummy Bakery** (Львів, самовивіз — с. Рясне-Руське): різдвяний каталог десертів, перевірка доступності дати під ліміт замовлень, оформлення заявки з урахуванням реальних правил приймання замовлень та сторінка відгуків клієнтів.

Проєкт виконано у фірмовій світло-блакитній і графітовій палітрі (`#D7EFFA`, `#F2F9FD`, `#111827`).

- **GitHub репозиторій:** https://github.com/daryna698/yummy-bakery
- **Демо (Vercel):** https://yummy-bakery.vercel.app/
- **Рівень:** **A (93)**

---

## Короткий підсумок

Реалізовано клієнтський SPA-застосунок для **Yummy Bakery**, який охоплює весь шлях клієнта від вибору десерту до бронювання дати й публікації відгуку:

- каталог із 8 різдвяних позицій, живий пошук за назвою і смаками, фільтр за категоріями, окрема сторінка виробу та сторінка 404;
- спільний клієнтський стан у `Zustand` (із синхронізацією в `localStorage`) та серверний стан у `TanStack Query` (кешування, `AbortSignal`, мутації та інвалідація кешу);
- оформлення замовлення (`React Hook Form + Zod`) з урахуванням реальних правил пекарні: замовлення через Telegram/Viber, самовивіз або доставка таксі з умовною валідацією адреси, слоти видачі, варіанти оплати та ліміт до 3 замовлень на день із підбором найближчих вільних дат;
- 4 реальні відгуки клієнтів з Instagram (з відповідями кондитерки), автоматичний підрахунок середньої оцінки та форма додавання нового відгуку;
- модульна компонентна архітектура з патерном **Compound Components** (`DessertCard`), оптимізація рендерів (`React.memo`, `useMemo`, `useCallback`, `React.lazy` + `Suspense`), доступність (a11y) і деплой SPA на Vercel.

---

## Основний функціонал

- **Каталог (`/`)**
  - 8 різдвяних позицій (пляцки, горішки, пампухи, тістечка) із вибором ваги або набору.
  - Керований пошук за назвою та смаками (фісташка, мак тощо) й фільтр за категоріями.
  - Обробка всіх станів запиту: завантаження, помилка з кнопкою повтору, порожній каталог і порожній результат пошуку зі скиданням фільтрів.
- **Сторінка виробу (`/desserts/:id`)**
  - Детальний опис, список смаків/складу, вибір ваги/набору та додавання до замовлення.
  - Коректний стан при відсутності товару й помилці запиту.
- **Оформлення замовлення (`/order`)**
  - Кошик із видаленням позицій і автоматичним підрахунком суми (лічильник у шапці й `document.title` оновлюються автоматично).
  - Актуальні умови замовлення, видачі та доставки:
    - Замовлення оформлюються через особисті повідомлення, Telegram або Viber (**+380 (68) 316-51-94**) — **по телефону замовлення не приймаються**.
    - Спосіб отримання: **самовивіз (с. Рясне-Руське)** або **доставка таксі**
    - Час видачі: **10:00–12:00** та **18:00–21:00**.
    - Оплата: **завдаток** або **повна оплата**.
    - Фірмове упакування.
  - Перевірка ліміту **до 3 замовлень на день** через власний хук `useDateAvailability`:
    - На заповнену дату (`24.12.2026`, `31.12.2026` задані як заповнені для демонстрації) відправка блокується без `POST`-запиту, відображається відмова та кнопки вибору найближчих вільних дат.
    - На вільну дату надсилається `POST`-запит, повертається підтвердження з номером `YB-...`, оновлюється лічильник зайнятості дати, кошик очищується, а заявка зберігається в історії.
- **Відгуки (`/reviews`)**
  - Відображення 4 реальних відгуків клієнтів з Instagram та автоматичним підрахунком середньої оцінки.
  - Форма публікації нового відгуку з валідацією (`React Hook Form + Zod`) та `POST`-запитом.

---

## Технологічний стек

| Категорія             | Технології                                                                                    |
| :-------------------- | :-------------------------------------------------------------------------------------------- |
| Основний стек         | React 19, TypeScript, Vite                                                                    |
| Маршрутизація         | React Router (`BrowserRouter`, динамічний маршрут `/desserts/:id`, `React.lazy` + `Suspense`) |
| Клієнтський стан      | Zustand + middleware `persist` (`localStorage`, ключ `yummy_bakery_store`)                    |
| Серверний стан і HTTP | TanStack Query (`useQuery`, `useMutation`, інвалідація кешу), Fetch API + `AbortSignal`       |
| Форми та валідація    | React Hook Form, Zod (`zodResolver`, `superRefine`)                                           |
| Якість коду           | ESLint, Prettier                                                                              |
| Хостинг SPA           | Vercel (`vercel.json` із правилом `rewrites` на `/index.html`)                                |

---

## Архітектура та Mermaid-діаграми

### 1. Діаграма потоку даних і стану

```mermaid
flowchart TD
  subgraph StoreBlock["Глобальний стан (Zustand + persist)"]
    Store["useOrderStore<br/>items, bookings, bookedDates, reviews"]
    LS["localStorage<br/>ключ: yummy_bakery_store"]
  end

  subgraph ServerBlock["Серверний стан (TanStack Query + API)"]
    TQCache["QueryClient кеш<br/>desserts (каталог), dessert(id) (виріб)"]
    TQMut["useMutation<br/>submitBooking, submitReview"]
    API["bakeryApi.ts<br/>fetch + isAbortError"]
    Server["REST API<br/>VITE_API_URL / JSONPlaceholder"]
  end

  subgraph PagesBlock["Сторінки та локальний стан"]
    Catalog["CatalogPage (/)<br/>локальний стан: search, category"]
    Details["DessertDetailsPage (/desserts/:id)<br/>useParams: id"]
    Order["OrderPage (/order)<br/>локальний стан: notification + RHF"]
    Reviews["ReviewsPage (/reviews)"]
    DateHook["useDateAvailability"]
  end

  subgraph ComponentsBlock["Компоненти та локальний стан UI"]
    Header["Header"]
    CatalogFilters["CatalogFilters"]
    CatalogCard["CatalogDessertCard (React.memo)"]
    DessertCard["DessertCard (Compound + Context)"]
    OptionPicker["DessertOptionPicker<br/>локальний стан: selectedOptionId"]
    OrderConditions["OrderConditions (React.memo)"]
    OrderSummary["OrderSummary (React.memo)"]
    BookingForm["BookingForm (RHF)"]
    BookingNotif["BookingNotification"]
    ConfirmedList["ConfirmedBookingsList (React.memo)"]
    ReviewList["ReviewList"]
    ReviewCard["ReviewCard (React.memo)"]
    ReviewForm["ReviewForm<br/>локальний стан: status + RHF"]
  end

  Store <-->|"persist: читання і запис стану"| LS
  Store -->|"селектор items.length"| Header
  Store -->|"items, bookings, bookedDates"| Order
  Store -->|"bookedDates"| DateHook
  Store -->|"reviews"| Reviews

  Catalog -->|"дія addItem"| Store
  Details -->|"дія addItem"| Store
  Order -->|"дії removeItem, confirmBooking"| Store
  ReviewForm -->|"дія addReview"| Store

  TQCache -->|"useQuery: кеш каталогу"| Catalog
  TQCache -->|"useQuery: кеш виробу за id"| Details
  Order -->|"mutate: payload бронювання"| TQMut
  ReviewForm -->|"mutate: payload відгуку"| TQMut
  TQMut -->|"onSuccess: invalidateQueries desserts"| TQCache
  TQCache -->|"GET + AbortSignal"| API
  TQMut -->|"POST"| API
  API <-->|"HTTP JSON"| Server

  Catalog -->|"props: search, category, onSearchChange, onCategoryChange"| CatalogFilters
  Catalog -->|"props: dessert, onAdd (addItem)"| CatalogCard
  CatalogCard -->|"props: dessert, children"| DessertCard
  Details -->|"props: dessert, className, children (Picker: layout='row')"| DessertCard
  DessertCard -->|"context: dessert; props: onAdd, layout"| OptionPicker

  Order -->|"watchedDate"| DateHook
  DateHook -->|"availability: status, message, suggestedDates"| Order
  Order -->|"рендер секції (без props)"| OrderConditions
  Order -->|"props: items, totalPrice, onRemoveItem"| OrderSummary
  Order -->|"props: register, errors, isSubmitting, availability, deliveryMethod, busyDates, totalPrice, onSubmit, onPickSuggestedDate"| BookingForm
  Order -->|"props: notification, onPickDate"| BookingNotif
  Order -->|"props: bookings"| ConfirmedList

  Reviews -->|"props: reviews"| ReviewList
  ReviewList -->|"props: review"| ReviewCard
  Reviews -->|"рендер форми (без props)"| ReviewForm
```

### 2. Сценарій валідації та бронювання дати

```mermaid
sequenceDiagram
  actor U as Користувач
  participant F as OrderPage / BookingForm
  participant Z as Zod (bookingSchema)
  participant H as useDateAvailability
  participant Q as TanStack Query (useMutation)
  participant A as bakeryApi.ts
  participant S as useOrderStore (Zustand)

  U->>F: Заповнює форму й натискає кнопку
  F->>Z: Валідація полів (noValidate + zodResolver)
  alt Невалідні дані
    Z-->>F: Помилки біля полів (aria-invalid, role alert)
  else Валідні дані
    F->>H: Перевірка ліміту дати (макс. 3/день)
    alt Дата заповнена
      H-->>F: Статус full + кнопки найближчих вільних дат
      F-->>U: Попередження про відмову (POST не надсилається)
    else Дата вільна
      F->>Q: mutate(bookingPayload)
      Q->>A: POST /posts
      A-->>Q: Підтверджений запис (id YB-...)
      Q->>S: confirmBooking(booking) + очищення кошика
      S-->>F: Оновлення localStorage і лічильника в Header
      Q-->>F: invalidateQueries desserts
      F-->>U: Банер підтвердження + контакти Telegram/Viber
    end
  end
```

### 3. Патерн Compound Components (`DessertCard`)

```mermaid
flowchart LR
  Card["DessertCard (Compound Component + Context)"] -->|"context: dessert"| Img["DessertCard.Image"]
  Card -->|"context: dessert"| Body["DessertCard.Body"]
  Card -->|"context: dessert"| Flav["DessertCard.Flavors"]
  Card -->|"context: dessert; props: onAdd, layout"| Pick["DessertCard.Picker"]
  Card -->|"children"| Act["DessertCard.Actions"]

  CatalogItem["CatalogDessertCard (React.memo)"] -->|"props: dessert, children"| Card
  DetailsPage["DessertDetailsPage"] -->|"props: dessert, className, children"| Card
```

---

## Структура проєкту

```text
src/
├── api/
│   ├── bakeryApi.ts             # GET/POST запити через fetch + isAbortError
│   ├── queryClient.ts           # Конфігурація TanStack Query (staleTime, retry)
│   └── queryKeys.ts             # Ключі кешу запитів
├── components/
│   ├── ui/                      # Перевикористовувані примітиви (BakeryLogo, FormField, LoadingState, StatusBanner)
│   ├── desserts/                # CatalogDessertCard, CatalogFilters, DessertMedia, DessertOptionPicker, FlavorBadges, dessertCardContext
│   ├── order/                   # BookingForm, BookingNotification, ConfirmedBookingsList, OrderConditions, OrderSummary
│   ├── reviews/                 # ReviewCard, ReviewForm, ReviewList
│   ├── DessertCard.tsx          # Складений компонент (Compound Components)
│   ├── Footer.tsx
│   └── Header.tsx
├── data/
│   ├── booking.ts               # Ліміт 3/день, слоти видачі, доставка, оплата, утиліти дат
│   ├── desserts.ts              # 8 різдвяних позицій і контакти пекарні
│   └── reviews.ts               # 4 реальні відгуки клієнтів з Instagram
├── hooks/
│   └── useDateAvailability.ts   # Перевірка вільної/минулої/заповненої дати й підбір альтернатив
├── pages/
│   ├── CatalogPage.tsx
│   ├── DessertDetailsPage.tsx
│   ├── NotFoundPage.tsx
│   ├── OrderPage.tsx
│   └── ReviewsPage.tsx
├── schemas/
│   ├── bookingSchema.ts         # Схема Zod із superRefine для доставки таксі
│   └── reviewSchema.ts          # Схема Zod для форми відгуку
├── store/
│   └── useOrderStore.ts         # Zustand-стор із persist
├── types/
│   ├── order.ts
│   └── review.ts
├── App.tsx                      # Роути та code splitting (React.lazy + Suspense)
├── index.css                    # Стилі та дизайн-токени палітри
├── main.tsx                     # Підключення QueryClientProvider
└── vite-env.d.ts                # Типи Vite для import.meta.env
```

---

## Інженерні рішення

- **API та обмеження демо-бекенду:** усі HTTP-запити ізольовано в `src/api/bakeryApi.ts`, базовий URL береться з публічної змінної `VITE_API_URL` (за замовчуванням `https://jsonplaceholder.typicode.com`). Оскільки `JSONPlaceholder` лише імітує збереження при `POST /posts`, підтверджені заявки та нові відгуки після успішної відповіді сервера зберігаються в клієнтському стані (`Zustand` + `localStorage`).
- **Скасування запитів:** `TanStack Query` автоматично передає `AbortSignal` у `fetchDesserts` та `fetchDessertById`, щоб застарілі запити не перезаписували актуальний стан при переходах між сторінками.
- **Точкова підписка в Zustand:** `Header` підписується лише на `state.items.length`, тому додавання відгуків або зміна списку заявок не спричиняє його зайвий ререндер.
- **Доступність (a11y):**
  - `lang="uk"` у `index.html`, семантичні лендмарки `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`.
  - Посилання пропуску навігації (`.skip-link`) та видимий `:focus-visible` для навігації з клавіатури.
  - Строга ієрархія заголовків (`h1` на кожній сторінці → `h2` для секцій), зв’язок полів із підказками та помилками через `htmlFor`, `aria-invalid`, `aria-describedby` і `role="alert"`.
  - Оцінки зірочками в `ReviewCard` мають `role="img"` та `aria-label` на зовнішньому `<span>` (візуальні символи сховані через `aria-hidden="true"`), що усуває порушення `aria-prohibited-attr` у `axe DevTools` і дозволяє скрінрідеру озвучувати оцінку.
  - Підібраний контраст для кнопок, помилок, плейсхолдерів та оцінок зірочками.
- **Оптимізація рендерів:**
  - `React.memo` для `CatalogDessertCard`, `OrderConditions`, `OrderSummary`, `ConfirmedBookingsList` та `ReviewCard`.
  - `useMemo` для фільтрації каталогу, значення контексту `DessertCard`, підрахунку `totalPrice`, `busyDates`, перевірки доступності дати й середньої оцінки відгуків.
  - `useCallback` для стабільних обробників (`handleResetFilters`, `handlePickSuggestedDate`).
  - Code splitting маршрутів через `React.lazy` + `Suspense` (окремі чанки для `/desserts/:id`, `/order`, `/reviews` і 404).
  - Замір у **React DevTools Profiler** (мобільний режим `iPhone SE 375×667`): у зафіксованому комміті `1 / 23` час рендеру становив `3.4 ms` (`Layout effects: 0.1 ms`, `Passive effects: 0.2 ms`, `CatalogPage: 2.4 ms`), мемоізовані дочірні компоненти не перерендерювалися.

---

## Локальний запуск

```bash
# Встановлення залежностей
npm install

# Режим розробки
npm run dev
```

### Доступні скрипти

| Команда                | Призначення                                            |
| :--------------------- | :----------------------------------------------------- |
| `npm run dev`          | Локальний сервер розробки Vite                         |
| `npm run build`        | Перевірка типів (`tsc -b`) і продакшн-збірка в `dist/` |
| `npm run lint`         | Перевірка коду через ESLint                            |
| `npm run format`       | Автоформатування файлів через Prettier                 |
| `npm run format:check` | Перевірка форматування без перезапису файлів           |

---

## Деплой

Застосунок задеплоєно на **Vercel**: https://yummy-bakery.vercel.app/.

Для коректної роботи SPA-маршрутів у корені проєкту додано `vercel.json` із перенаправленням усіх шляхів на `/index.html`, щоб прямий перехід або оновлення сторінок `/desserts/:id`, `/order`, `/reviews` не повертали 404.

---

## Використання AI

- **Інструмент:** **Gemini** (Plus).
- **Для чого використовувався:**
  - планування етапів розробки та рефакторинг повторюваного JSX у модульні UI- й доменні компоненти;
  - міграція глобального стану на `Zustand` (`persist`) і серверних запитів на `TanStack Query` (`useQuery`, `useMutation`, інвалідація кешу);
  - налаштування валідації форм (`React Hook Form + Zod`, умовне правило `superRefine` для доставки таксі).
  - підготовка структури `README.md` і `Mermaid`-діаграм.
