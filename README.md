# Касса самообслуживания

Веб-приложение кассы самообслуживания для работы на киоске. Покупатель сканирует товары, система контролирует вес и блокирует кассу при расхождении.

## Технологический стек

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: NestJS + TypeScript
- **БД**: PostgreSQL (Prisma ORM)
- **Кэш**: Redis
- **Realtime**: Socket.io (WebSocket)
- **Hardware Bridge**: Bun + Socket.io

## Структура проекта

```
├── client/              # React SPA (Vite)
├── server/              # NestJS API
├── hardware-bridge/     # Локальный сервис для оборудования
├── packages/
│   ├── shared/          # Общие утилиты
│   └── types/           # Общие TypeScript типы
├── docker-compose.yml
└── biome.json           # Linter + Formatter
```

## Быстрый старт

### Установка зависимостей

```bash
bun install
```

### Запуск всех сервисов

```bash
bun dev
```

### Запуск отдельных сервисов

```bash
bun run dev:server    # NestJS на порту 3001
bun run dev:client    # Vite dev server
bun run dev:bridge    # Hardware Bridge на порту 9100
```

### База данных

```bash
docker compose up -d  # PostgreSQL + Redis
cd server && bunx prisma migrate dev
```

### Linting и форматирование

```bash
bun run lint          # Проверка Biome
bun run lint:fix      # Исправление Biome
bun run format        # Форматирование
```

## Переменные окружения

Создайте `.env` файл в `server/`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/kassa
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
WEIGHT_TOLERANCE_GRAMS=20
```
