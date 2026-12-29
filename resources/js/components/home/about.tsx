import { Section } from '@/components/home/section';
import { PlaceholderTag } from '@/components/placeholder-tag';
import { about, sections } from '@/content/homepage';

export function About() {
    return (
        <Section
            id={sections.about.id}
            title="Welcome to our church"
            className="bg-secondary"
        >
            <div className="mt-8 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
                <div className="flex max-w-prose flex-col gap-5 text-lg md:text-xl md:leading-relaxed">
                    {about.introduction.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
                <div>
                    <h3 className="text-2xl">Our leaders</h3>
                    <ul className="mt-5 flex flex-col gap-4">
                        {about.leaders.map((leader) => (
                            <li key={leader.name}>
                                <p className="text-lg leading-snug font-bold">
                                    {leader.name}
                                </p>
                                <p className="text-muted-foreground">
                                    {leader.role}
                                </p>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 flex flex-col items-start gap-2">
                        <p>{about.leadersWelcome.text}</p>
                        {about.leadersWelcome.isPlaceholder && (
                            <PlaceholderTag />
                        )}
                    </div>
                </div>
            </div>
        </Section>
    );
}
