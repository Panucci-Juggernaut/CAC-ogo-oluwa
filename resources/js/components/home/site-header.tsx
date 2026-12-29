import { Menu } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useRef, useState } from 'react';
import { ChurchLogo } from '@/components/church-logo';
import { containerClass } from '@/components/home/section';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { church, sectionLinks, sections } from '@/content/homepage';
import { cn } from '@/lib/utils';

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-40 border-b bg-background">
            <div
                className={cn(
                    containerClass,
                    'flex h-16 items-center justify-between gap-3',
                )}
            >
                <a
                    href="#top"
                    className="flex min-h-11 items-center gap-2.5 font-heading text-lg leading-tight"
                >
                    <ChurchLogo className="size-11 shrink-0" />
                    {church.name}
                </a>

                <nav aria-label="Main" className="hidden lg:block">
                    <ul className="flex gap-6">
                        {sectionLinks.map((link) => (
                            <li key={link.id}>
                                <a
                                    href={`#${link.id}`}
                                    className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-1 lg:gap-3">
                    <ThemeToggle />
                    <Button
                        asChild
                        size="lg"
                        className="hidden h-11 sm:inline-flex"
                    >
                        <a href={`#${sections.visit.id}`}>
                            {sections.visit.label}
                        </a>
                    </Button>
                    <MobileMenu />
                </div>
            </div>
        </header>
    );
}

function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const chosenSectionId = useRef<string | null>(null);

    function chooseSection(event: MouseEvent, id: string) {
        event.preventDefault();
        chosenSectionId.current = id;
        setIsOpen(false);
    }

    /**
     * The open menu locks scrolling and returns focus to its button on close,
     * so moving to the chosen section has to wait until it has closed.
     */
    function goToChosenSection(event: Event) {
        const id = chosenSectionId.current;
        const section = id ? document.getElementById(id) : null;

        chosenSectionId.current = null;

        if (!section) {
            return;
        }

        event.preventDefault();
        window.location.hash = section.id;
        section.focus({ preventScroll: true });
        section.scrollIntoView();
    }

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon-lg"
                    className="lg:hidden"
                    aria-label="Open menu"
                >
                    <Menu aria-hidden />
                </Button>
            </SheetTrigger>
            <SheetContent
                className="overflow-y-auto"
                onCloseAutoFocus={goToChosenSection}
            >
                <SheetHeader className="pr-16">
                    <SheetTitle className="font-heading text-xl font-normal">
                        {church.name}
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                        Links to each part of this page
                    </SheetDescription>
                </SheetHeader>
                <nav aria-label="Menu" className="px-4 pb-6">
                    <ul className="flex flex-col">
                        {sectionLinks.map((link) => (
                            <li key={link.id} className="border-b">
                                <a
                                    href={`#${link.id}`}
                                    onClick={(event) =>
                                        chooseSection(event, link.id)
                                    }
                                    className="flex min-h-12 items-center text-lg"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <Button asChild size="lg" className="mt-6 w-full">
                        <a
                            href={`#${sections.visit.id}`}
                            onClick={(event) =>
                                chooseSection(event, sections.visit.id)
                            }
                        >
                            {sections.visit.label}
                        </a>
                    </Button>
                </nav>
            </SheetContent>
        </Sheet>
    );
}
