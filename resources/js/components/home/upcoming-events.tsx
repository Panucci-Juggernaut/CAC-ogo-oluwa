import { Section } from '@/components/home/section';
import { PlaceholderTag } from '@/components/placeholder-tag';
import { events, sections } from '@/content/homepage';

export function UpcomingEvents() {
    return (
        <Section
            id={sections.events.id}
            title="Upcoming events"
            className="border-t"
        >
            {events.length === 0 ? (
                <p className="mt-6 max-w-prose text-lg">
                    There are no special events planned just now. Our{' '}
                    <a
                        href={`#${sections.services.id}`}
                        className="text-primary underline underline-offset-4"
                    >
                        weekly services
                    </a>{' '}
                    continue as usual.
                </p>
            ) : (
                <ul className="mt-8">
                    {events.map((event) => (
                        <li
                            key={`${event.title}-${event.date}`}
                            className="grid gap-x-8 gap-y-2 border-b py-6 md:grid-cols-[14rem_1fr]"
                        >
                            <p className="font-heading text-xl">{event.date}</p>
                            <div className="flex min-w-0 flex-col items-start gap-1.5">
                                <h3 className="max-w-full text-2xl leading-snug wrap-break-word">
                                    {event.title}
                                </h3>
                                <p className="text-muted-foreground">
                                    {event.time}, {event.place}
                                </p>
                                {event.isPlaceholder && <PlaceholderTag />}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </Section>
    );
}
