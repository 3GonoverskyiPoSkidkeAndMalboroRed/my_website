# my_website

Личный сайт на **Astro 7.4.13** и **Tailwind CSS 4.3.5**. Сборка статическая, production-раздачу выполняет Caddy. Используется актуальная безопасная ветка Astro; стек и статическая архитектура соответствуют референсу.

## Страницы

- `/` — главная с ASCII-артом и Spotify-плейлистами;
- `/blog/` — заготовка блога;
- `/libraries/` — книги, инструменты и полезные ссылки;
- `/contacts/` — почта и социальные сети;
- `/404` — страница ошибки.

## Требования

- Node.js **22.23.4 или новее** для локального запуска;
- Docker и Docker Compose для контейнерного запуска.

## Локальная разработка

Через Docker:

```bash
docker compose --profile dev up
```

Или напрямую:

```bash
npm ci
npm run dev
```

Открой [http://127.0.0.1:8088](http://127.0.0.1:8088) для Docker-варианта или адрес, который выведет Astro.

## Spotify

Используется официальный **Spotify Embed**, поэтому API-ключ и OAuth не нужны. Добавьте ссылки на плейлисты в `src/config/playlists.ts`:

```ts
export const playlists: SpotifyPlaylist[] = [
  {
    title: "RUNNERS CLUB",
    description: "Музыка для длинных забегов.",
    url: "https://open.spotify.com/playlist/ID_ПЛЕЙЛИСТА",
  },
];
```

Поддерживаются полная ссылка, `spotify:playlist:ID` и чистый ID. Плееры загружаются лениво и автоматически подстраиваются под две колонки.

## Контакты

Почта и ссылки на соцсети настраиваются в `src/config/site.ts`. Перед публикацией замените адрес `hello@fuck-society.online` на реальный.

## Цветовая схема

Токены находятся в `src/styles/global.css` и повторяют референс:

- фон: `#f7f7f7`;
- основной акцент: `#800000` (maroon);
- выделение текста: `#b6d250`;
- светлый акцент: `#ffe4e1`;
- шрифт: Times / Times New Roman.

## Production

```bash
npm run build
```

Или через Docker:

```bash
docker compose --profile prod up -d --build
```

Готовые файлы находятся в `dist/`. В `Caddyfile` укажите актуальный домен, если он изменится.
