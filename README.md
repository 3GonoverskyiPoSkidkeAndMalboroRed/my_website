# my_website

Личный сайт на **Astro 7.4.13** и **Tailwind CSS 4.3.5**. Сборка статическая, production-раздачу выполняет Caddy. Используется актуальная безопасная ветка Astro; стек и статическая архитектура соответствуют референсу.

## Страницы

- `/` — главная с крупным ASCII-артом;
- `/libraries/` — ссылка Spotify, раскрывающая список из трёх плейлистов;
- `/contacts/` — почта и социальные сети;
- `/404` — страница ошибки.

Страница блога временно отключена. Её код сохранён в `src/pages/blog.astro.disabled`; чтобы вернуть её, переименуйте файл обратно в `blog.astro` и добавьте ссылку в `src/components/Header.astro`.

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

Используется официальный **Spotify Embed**, поэтому API-ключ и OAuth не нужны. На `/libraries/` красная ссылка Spotify раскрывает список прямо на странице. Каждый трек или плейлист также оформлен ссылкой и раскрывает свой плеер без перехода на Spotify.

В `src/config/playlists.ts` добавьте ссылки на треки или плейлисты:

```ts
export const playlists: SpotifyPlaylist[] = [
  {
    title: "RUNNERS CLUB",
    description: "Музыка для длинных забегов.",
    url: "https://open.spotify.com/playlist/ID_ПЛЕЙЛИСТА",
    // Или трек: https://open.spotify.com/track/ID_ТРЕКА
  },
];
```

Поддерживаются полная ссылка, `spotify:playlist:ID`, `spotify:track:ID` и чистый ID плейлиста. Сейчас подключены три публичных демонстрационных трека — замените их на свои. Iframe не получает `src` до раскрытия конкретного элемента и дополнительно использует `loading="lazy"`.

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
