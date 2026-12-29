<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <meta name="description" content="CAC Ògo Olúwa is a Christ Apostolic Church congregation in Bariga, Lagos. See our weekly service times and plan your visit.">
        <meta property="og:type" content="website">
        <meta property="og:site_name" content="{{ config('app.name') }}">
        <meta property="og:title" content="CAC Ògo Olúwa, Bariga, Lagos">
        <meta property="og:description" content="Join us for Sunday service from 8am, and for prayer and Bible study through the week.">
        <meta property="og:url" content="{{ url()->current() }}">
        <meta name="twitter:card" content="summary">

        {{-- Applies the theme before first paint. Keep in step with resources/js/hooks/use-theme.ts. --}}
        <script>
            (() => {
                let saved = null;

                try {
                    saved = localStorage.getItem('theme');
                } catch {}

                const isDark = saved
                    ? saved === 'dark'
                    : matchMedia('(prefers-color-scheme: dark)').matches;

                document.documentElement.classList.toggle('dark', isDark);
            })();
        </script>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
