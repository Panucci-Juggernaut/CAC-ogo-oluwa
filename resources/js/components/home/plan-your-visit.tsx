import { Mail, MapPin, Phone } from 'lucide-react';
import { Section } from '@/components/home/section';
import { PlaceholderTag } from '@/components/placeholder-tag';
import { Button } from '@/components/ui/button';
import { church, sections, visitNotes } from '@/content/homepage';

export function PlanYourVisit() {
    return (
        <Section id={sections.visit.id} title={sections.visit.label}>
            <div className="mt-8 grid gap-14 md:grid-cols-2 md:gap-16">
                <div>
                    <h3 className="text-2xl">Find us</h3>
                    <address className="mt-4 text-xl leading-relaxed not-italic md:text-2xl md:leading-relaxed">
                        {church.address}
                    </address>
                    <Button asChild size="lg" className="mt-5">
                        <a href={church.directionsUrl}>
                            <MapPin aria-hidden />
                            Get directions
                        </a>
                    </Button>
                    <h3 className="mt-10 text-2xl">Contact us</h3>
                    <ul className="mt-3 flex flex-col">
                        <li>
                            <a
                                href={church.phone.href}
                                className="inline-flex min-h-11 items-center gap-3 text-lg underline underline-offset-4"
                            >
                                <Phone aria-hidden className="size-5" />
                                {church.phone.label}
                            </a>
                        </li>
                        <li>
                            <a
                                href={church.email.href}
                                className="inline-flex min-h-11 items-center gap-3 text-lg underline underline-offset-4"
                            >
                                <Mail aria-hidden className="size-5 shrink-0" />
                                <span className="min-w-0 wrap-anywhere">
                                    {church.email.label}
                                </span>
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-2xl">What to expect</h3>
                    <dl className="mt-4 flex flex-col gap-6">
                        {visitNotes.map((note) => (
                            <div key={note.question}>
                                <dt className="text-lg font-bold">
                                    {note.question}
                                </dt>
                                <dd className="mt-1 flex flex-col items-start gap-2 text-muted-foreground">
                                    {note.answer}
                                    {note.isPlaceholder && <PlaceholderTag />}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </Section>
    );
}
