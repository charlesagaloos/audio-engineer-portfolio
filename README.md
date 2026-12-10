# Charles Agaloos Audio Portfolio

Laravel 13 + React/Vite portfolio for Charles Agaloos, featuring client mixing/mastering work and his artist profile JOH.

## Stack

- PHP 8.5 / Laravel 13
- React 19 with Vite
- Tailwind CSS 4
- SQLite for local development
- Docker Compose with PHP 8.5 and Node 22 services

## Local development

```powershell
composer install
npm install
php artisan migrate
npm run dev
php artisan serve
```

Open `http://localhost:8000`.

## Docker

Make sure Docker Desktop is running, then:

```powershell
docker compose up --build
```

Open `http://localhost:8000` for Laravel and `http://localhost:5173` for the Vite dev server.

## Content starting points

- React experience: `resources/js/app.jsx`
- Visual system: `resources/css/app.css`
- Laravel entry view: `resources/views/welcome.blade.php`
- Web route: `routes/web.php`
