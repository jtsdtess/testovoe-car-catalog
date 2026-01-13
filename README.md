# Car Catalog

> Nuxt 4 automobile catalog with SSR, filtering, search, and persistent storage.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| [Nuxt](https://nuxt.com) | 4.2.2 | SSR framework |
| [Vue](https://vuejs.org) | 3.5.26 | UI layer |
| [Pinia](https://pinia.vuejs.org) | 3.0.4 | State management |
| [Tailwind CSS](https://tailwindcss.com) | 6.13.1 | Styling |
| TypeScript | 5.7.2 | Type safety |

## Features

- **Catalog browsing** — 20+ vehicles with filterable grid layout
- **Search & filters** — By make, model, year range (synchronized with URL query params)
- **Detail pages** — Extended specs from CarQuery API integration
- **Persistent storage** — Cached details survive page reload (localStorage)
- **SSR/SPA hybrid** — Build target agnostic, works in both modes
- **Responsive design** — Mobile-first Tailwind grid system

## Project Structure

```
app/
├── pages/
│   ├── index.vue              # Catalog grid with filters
│   └── car/[id].vue           # Vehicle details
├── components/
│   ├── Header.vue
│   ├── CarCard.vue
│   ├── CarDetails.vue
│   ├── SearchBar.vue
│   ├── FilterPanel.vue
│   ├── LoadingSpinner.vue
│   └── ErrorMessage.vue
├── stores/
│   └── cars.ts                # Pinia store w/ persist
└── data/
    └── cars.json              # Vehicle seed data

server/api/
├── cars.get.ts                # Local catalog endpoint
└── carquery/[...slug].get.ts  # CarQuery proxy

types/
└── car.ts                     # TypeScript interfaces
```

## Architecture

```mermaid
flowchart TD
    A[User] --> B[NuxtPage]
    B --> C{Route}
    C -->|/| D[index.vue]
    C -->|/car/:id| E["car/[id].vue"]

    D --> F[CarsStore]
    E --> F
    F --> G["/api/cars"]
    F --> H["/api/carquery/..."]

    F -.->|persist| I[localStorage]

    D --> J[SearchBar]
    D --> K[FilterPanel]
    J --> L["URL Query Params"]
    K --> L
```

## Commands

```bash
# Development
npm run dev

# Build
npm run build        # SSR
npm run build:spa    # SPA

# Preview production
npm run preview

# Lint / Format
npm run lint
npm run format
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cars` | Full vehicle catalog |
| GET | `/api/carquery/:make/:model/:year` | Extended specs from CarQuery |

## State Persistence

Only `apiData` (CarQuery responses) is persisted to localStorage. The full catalog reloads on each visit to ensure fresh data.

```typescript
// app/stores/cars.ts
persist: {
  key: 'car-catalog-api-data',
  storage: localStorage,
  pick: ['apiData']
}
```

## Type Safety

Strict TypeScript enabled. Interfaces defined in `types/car.ts`:
- `Car` — Base vehicle data
- `CarDetails` — Extended with specs, trims, pricing
- `CarTrim` — Trim level configuration
- `CarFilters` / `CarQueryParams` — Filter types

## Notes

- `typeCheck: false` in `nuxt.config.ts` — TS limitation with non-ASCII paths
- Relative imports required from `app/pages/` → `app/stores/` (Nuxt 4 alias resolution)
- Images sourced from loremflickr.com (placeholder service)

---

# Каталог автомобилей

> Каталог автомобилей на Nuxt 4 с SSR, фильтрацией, поиском и постоянным хранилищем.

## Быстрый старт

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`

## Технологии

| Технология | Версия | Назначение |
|------------|--------|------------|
| [Nuxt](https://nuxt.com) | 4.2.2 | SSR фреймворк |
| [Vue](https://vuejs.org) | 3.5.26 | UI слой |
| [Pinia](https://pinia.vuejs.org) | 3.0.4 | Управление состоянием |
| [Tailwind CSS](https://tailwindcss.com) | 6.13.1 | Стилизация |
| TypeScript | 5.7.2 | Типизация |

## Возможности

- **Просмотр каталога** — 20+ автомобилей с фильтруемой сеткой
- **Поиск и фильтры** — По марке, модели, диапазону лет (синхронизация с URL query параметрами)
- **Детальные страницы** — Расширенные характеристики через CarQuery API
- **Persistent storage** — Кеш деталей сохраняется при перезагрузке (localStorage)
- **SSR/SPA гибрид** — Работает в обоих режимах сборки
- **Адаптивный дизайн** — Mobile-first на основе Tailwind grid

## Команды

```bash
# Разработка
npm run dev

# Сборка
npm run build        # SSR
npm run build:spa    # SPA

# Превью продакшена
npm run preview

# Линтинг / Форматирование
npm run lint
npm run format
```
