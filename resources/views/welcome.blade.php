<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Alex Eno — mixing and mastering engineer for artists who want their records to hit with clarity, depth, and character.">
    <link rel="icon" type="image/png" href="{{ asset('images/joh-logo.png') }}">
    <title>{{ config('app.name', 'Alex Eno Audio') }}</title>
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body><div id="app"></div></body>
</html>
