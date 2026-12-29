import { ChurchLogo } from '@/components/church-logo';
import { containerClass } from '@/components/home/section';
import { church, sectionLinks, sections } from '@/content/homepage';
import { cn } from '@/lib/utils';

const linkClass =
    'inline-flex min-h-9 items-center underline-offset-4 hover:underline';

export function SiteFooter() {
    return (
        <footer className="border-t bg-secondary py-12">
            <div
                className={cn(
                    containerClass,
                    'grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]',
                )}
            >
                <div className="flex items-start gap-4">
                    <ChurchLogo className="size-16 shrink-0" />
                    <div>
                        <p className="font-heading text-xl">{church.name}</p>
                        <p>{church.fullName}</p>
                    </div>
                </div>
                <nav aria-label="Footer">
                    <ul>
                        {[...sectionLinks, sections.visit].map((link) => (
                            <li key={link.id}>
                                <a href={`#${link.id}`} className={linkClass}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="flex flex-col items-start">
                    <address className="not-italic">{church.address}</address>
                    <a href={church.phone.href} className={linkClass}>
                        {church.phone.label}
                    </a>
                    <a href={church.email.href} className={linkClass}>
                        {church.email.label}
                    </a>
                </div>
            </div>
            <p className={cn(containerClass, 'mt-10 text-muted-foreground')}>
                © {new Date().getFullYear()} {church.name}
            </p>
        </footer>
    );
}
