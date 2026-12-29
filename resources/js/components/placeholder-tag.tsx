import { cn } from '@/lib/utils';

export function PlaceholderTag({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                'inline-block rounded-sm border border-dashed border-current px-2 text-sm whitespace-nowrap text-mantle',
                className,
            )}
        >
            To be confirmed
        </span>
    );
}
