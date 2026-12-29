import { Section } from '@/components/home/section';
import { PlaceholderTag } from '@/components/placeholder-tag';
import { ministries, sections } from '@/content/homepage';

export function Ministries() {
    return (
        <Section id={sections.ministries.id} title={sections.ministries.label}>
            <ul className="mt-10 grid gap-x-16 gap-y-9 md:grid-cols-2">
                {ministries.map((ministry) => (
                    <li
                        key={ministry.name}
                        className="flex min-w-0 flex-col items-start gap-1.5"
                    >
                        <h3 className="max-w-full text-2xl wrap-break-word">
                            {ministry.name}
                        </h3>
                        <p className="text-muted-foreground">
                            {ministry.description}
                        </p>
                        {ministry.isPlaceholder && <PlaceholderTag />}
                    </li>
                ))}
            </ul>
        </Section>
    );
}
