# my_website

## Локальная разработка

```bash
docker compose --profile dev up
```

Открой [http://127.0.0.1:8088](http://127.0.0.1:8088). После изменений в файлах страницы достаточно обновить браузер.

## Запуск на сервере

```bash
docker compose --profile prod up -d --build
```
