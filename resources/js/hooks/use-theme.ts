import { useSyncExternalStore } from 'react';

const storageKey = 'theme';
const darkQuery = '(prefers-color-scheme: dark)';
const listeners = new Set<() => void>();

function readSavedTheme(): string | null {
    try {
        return localStorage.getItem(storageKey);
    } catch {
        return null;
    }
}

function applyTheme(isDark: boolean): void {
    document.documentElement.classList.toggle('dark', isDark);
    listeners.forEach((listener) => listener());
}

function followDevice(event: MediaQueryListEvent): void {
    if (!readSavedTheme()) {
        applyTheme(event.matches);
    }
}

function subscribe(listener: () => void): () => void {
    const query = window.matchMedia(darkQuery);

    if (listeners.size === 0) {
        query.addEventListener('change', followDevice);
    }

    listeners.add(listener);

    return () => {
        listeners.delete(listener);

        if (listeners.size === 0) {
            query.removeEventListener('change', followDevice);
        }
    };
}

function toggleTheme(): void {
    const isDark = !document.documentElement.classList.contains('dark');

    try {
        localStorage.setItem(storageKey, isDark ? 'dark' : 'light');
    } catch {
        // Storage is blocked: the choice still lasts until the page is closed.
    }

    applyTheme(isDark);
}

/** The first theme is applied by the inline script in app.blade.php. */
export function useTheme(): { isDark: boolean; toggleTheme: () => void } {
    const isDark = useSyncExternalStore(
        subscribe,
        () => document.documentElement.classList.contains('dark'),
        () => false,
    );

    return { isDark, toggleTheme };
}
