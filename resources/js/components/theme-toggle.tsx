import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';

export function ThemeToggle() {
    const { isDark, toggleTheme } = useTheme();

    return (
        <Button
            variant="ghost"
            size="icon-lg"
            onClick={toggleTheme}
            aria-label={isDark ? 'Use light mode' : 'Use dark mode'}
        >
            <Moon aria-hidden className="dark:hidden" />
            <Sun aria-hidden className="hidden dark:block" />
        </Button>
    );
}
