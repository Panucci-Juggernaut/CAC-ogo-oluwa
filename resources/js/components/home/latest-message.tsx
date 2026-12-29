import { Section } from '@/components/home/section';
import { PlaceholderTag } from '@/components/placeholder-tag';
import { latestMessage, sections } from '@/content/homepage';

export function LatestMessage() {
    return (
        <Section
            id={sections.message.id}
            title="Latest message"
            className="bg-hill text-hill-foreground"
        >
            {latestMessage ? (
                <div className="mt-8 grid gap-10 lg:grid-cols-[1.8fr_1fr] lg:gap-16">
                    <figure>
                        <blockquote className="font-heading text-3xl leading-snug text-balance text-banner md:text-5xl md:leading-tight">
                            <p>{latestMessage.scripture.text}</p>
                        </blockquote>
                        <figcaption className="mt-5 text-lg">
                            {latestMessage.scripture.reference},{' '}
                            {latestMessage.scripture.translation}
                        </figcaption>
                    </figure>
                    <div className="flex flex-col items-start gap-1.5 lg:self-end">
                        <h3 className="text-2xl">{latestMessage.title}</h3>
                        <p>{latestMessage.speaker}</p>
                        <p>{latestMessage.date}</p>
                        {latestMessage.isPlaceholder && (
                            <PlaceholderTag className="text-hill-foreground" />
                        )}
                    </div>
                </div>
            ) : (
                <p className="mt-6 max-w-prose text-lg">
                    Join us on Sunday to hear the next message.
                </p>
            )}
        </Section>
    );
}
