# Настройка eжедневных отчётов по продажам

## Запуск n8n

```bash
docker compose up -d n8n
```

n8n доступен по адресу: http://localhost:5678

## Настройка Telegram-бота

1. Откройте @BotFather в Telegram
2. Отправьте `/newbot`
3. Задайте имя бота (например, `Kassa Reports Bot`)
4. Сохраните полученный **токен** (формат: `123456:ABC-DEF...`)
5. Напишите боту любое сообщение
6. Получите ваш **Chat ID**:
   - Откройте `https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates`
   - Найдите `"chat":{"id":123456789}` — это ваш Chat ID

## Импорт workflow в n8n

1. Откройте http://localhost:5678
2. Пройдите начальную настройку (создайте аккаунт)
3. Перейдите в **Workflows** → **Import from File**
4. Выберите файл `n8n/daily-sales-report.json`

## Настройка credentials

1. В n8n перейдите в **Credentials** → **Add Credential**
2. Найдите **Telegram API**
3. Вставьте токен бота
4. Сохраните (запомните ID credential)
5. Откройте импортированный workflow
6. Кликните на ноду **Send to Telegram**
7. Выберите созданный credential
8. В ноде **Send to Telegram** замените `REPLACE_WITH_CREDENTIAL_ID` на реальный ID

## Настройка переменных окружения

В n8n добавьте переменную окружения:

- **Settings** → **Environment Variables**
- Добавьте: `TELEGRAM_CHAT_ID` = ваш Chat ID

Или задайте в `docker-compose.yml`:

```yaml
n8n:
  environment:
    - TELEGRAM_CHAT_ID=ваш_chat_id
```

## Адрес API сервера

Workflow обращается к `http://backend:3001` — это hostname Docker-сети.

Если NestJS запущен не в Docker, замените URL в ноде **Fetch Report** на:
- `http://host.docker.internal:3001/api/v1/transaction/report/daily`
- Или `http://<IP_машины>:3001/api/v1/transaction/report/daily`

## Тестирование

1. Активируйте workflow (toggle **Active** в правом верхнем углу)
2. Нажмите **Execute Workflow** для ручного запуска
3. Проверьте Telegram — должно прийти сообщение с отчётом

## Формат отчёта

```
📊 Отчёт по продажам
📅 02.08.2026 — 03.08.2026

Сводка:
• Транзакций: 42
• Выручка: 89 450,00 ₽
• Средний чек: 2 129,76 ₽
• Вес проданного: 156,0 кг

Топ-5 товаров:
1. Молоко 2.5% — 18 шт, 1 602,00 ₽
2. Хлеб белый — 15 шт, 825,00 ₽
3. Яблоки кг — 12 шт, 1 188,00 ₽

⚠️ Инцидентов: 3

Оплата:
• card: 35 шт, 76 230,00 ₽
• bonus: 7 шт, 13 220,00 ₽
```
