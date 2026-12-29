import { Section } from '@/components/home/section';
import { hoursOf } from '@/components/home/sunrise';
import { sections, serviceDays } from '@/content/homepage';
import type { ServiceDay } from '@/content/homepage';
import { cn } from '@/lib/utils';

export function ServiceTimes() {
    return (
        <Section id={sections.services.id} title={sections.services.label}>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                We meet every day. The longer the ray beside a day, the longer
                we meet.
            </p>
            <ul className="mt-10">
                {serviceDays.map((serviceDay, index) => (
                    <DayRow
                        key={serviceDay.day}
                        serviceDay={serviceDay}
                        isMain={index === 0}
                    />
                ))}
            </ul>
        </Section>
    );
}

function DayRow({
    serviceDay,
    isMain,
}: {
    serviceDay: ServiceDay;
    isMain: boolean;
}) {
    return (
        <li
            className={cn(
                'grid grid-cols-1 gap-x-8 gap-y-3 py-5 md:grid-cols-[16rem_1fr]',
                isMain
                    ? 'mb-3 rounded-lg bg-banner px-5 py-7 text-accent-foreground md:px-8'
                    : 'border-b md:px-8',
            )}
        >
            <div className="flex items-center gap-4 self-start md:flex-col md:items-start md:gap-2">
                <h3
                    className={cn(
                        'leading-tight',
                        isMain ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl',
                    )}
                >
                    {serviceDay.day}
                </h3>
                <Ray hours={hoursOf(serviceDay)} isMain={isMain} />
            </div>
            <ul className="flex flex-col gap-5">
                {serviceDay.sessions.map((session) => (
                    <li
                        key={session.name}
                        className="grid gap-x-8 sm:grid-cols-[1fr_11rem]"
                    >
                        <div>
                            <p className="text-lg leading-snug font-bold">
                                {session.name}
                            </p>
                            <p
                                className={cn(
                                    !isMain && 'text-muted-foreground',
                                )}
                            >
                                {session.description}
                            </p>
                        </div>
                        <p className="order-first font-heading text-xl sm:order-none sm:text-right">
                            {session.time}
                        </p>
                    </li>
                ))}
            </ul>
        </li>
    );
}

function Ray({ hours, isMain }: { hours: number; isMain: boolean }) {
    const length = hours * 28;

    return (
        <svg
            width={length}
            height="14"
            viewBox={`0 0 ${length} 14`}
            aria-hidden
            preserveAspectRatio="none"
            className={cn(
                'min-w-0 shrink',
                isMain
                    ? 'fill-accent-foreground'
                    : 'fill-hill dark:fill-banner',
            )}
        >
            <path d={`M0 4.5L${length} 0v14L0 9.5Z`} />
        </svg>
    );
}
