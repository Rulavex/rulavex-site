# Rulavex

Публичный лендинг Rulavex на русском языке.

## Локальный запуск

```sh
npm install
npm run dev
```

Сайт доступен по адресу `http://127.0.0.1:5173`.

## Production-сборка

```sh
npm run build
npm run preview
```
## Публикация

Исходники и публикация сайта находятся в [Rulavex/rulavex-site](https://github.com/Rulavex/rulavex-site).
После push в main GitHub Actions собирает проект и публикует только содержимое dist на https://rulavex.ru/.
Домен хранится в public/CNAME и в настройках GitHub Pages.
