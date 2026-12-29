import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
    id: string;
    title: string;
    className?: string;
    children: ReactNode;
}

export const containerClass = 'mx-auto w-full max-w-6xl px-5 sm:px-8';

export function Section({ id, title, className, children }: SectionProps) {
    const headingId = `${id}-heading`;

    return (
        <section
            id={id}
            aria-labelledby={headingId}
            tabIndex={-1}
            className={cn('py-16 md:py-24', className)}
        >
            <div className={containerClass}>
                <h2
                    id={headingId}
                    className="text-3xl leading-tight md:text-5xl"
                >
                    {title}
                </h2>
                {children}
            </div>
        </section>
    );
}
