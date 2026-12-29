import { containerClass } from '@/components/home/section';
import { Sunrise } from '@/components/home/sunrise';
import { Button } from '@/components/ui/button';
import { church, hero, mainService, sections } from '@/content/homepage';
import { cn } from '@/lib/utils';

export function Hero() {
    return (
        <section
            id="top"
            aria-labelledby="top-heading"
            tabIndex={-1}
            className="relative overflow-hidden bg-sky"
        >
            <div
                className={cn(
                    containerClass,
                    'grid lg:min-h-[38rem] lg:grid-cols-[1.05fr_1fr] lg:gap-8',
                )}
            >
                <div className="pt-10 lg:self-center lg:pt-12 lg:pb-32">
                    <h1
                        id="top-heading"
                        className="text-5xl leading-[1.05] sm:text-6xl xl:text-7xl"
                    >
                        {church.name}
                    </h1>
                    <p className="mt-3 text-lg">{church.fullName}</p>
                    <p className="mt-6 max-w-md text-xl leading-relaxed md:text-2xl md:leading-relaxed">
                        {hero.welcome}
                    </p>
                    <p className="mt-6 flex flex-col">
                        <span>{mainService.name}</span>
                        <strong className="font-heading text-3xl leading-tight font-normal">
                            {mainService.time}
                        </strong>
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <Button asChild size="lg">
                            <a href={`#${sections.visit.id}`}>
                                {sections.visit.label}
                            </a>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="border-foreground bg-transparent hover:bg-background dark:border-foreground dark:bg-transparent"
                        >
                            <a href={`#${sections.services.id}`}>
                                See all service times
                            </a>
                        </Button>
                    </div>
                </div>
                <Sunrise className="mx-auto mt-8 mb-10 w-full max-w-md self-end lg:mt-8 lg:mb-20 lg:max-w-none" />
            </div>
            <svg
                viewBox="0 0 1440 160"
                preserveAspectRatio="none"
                aria-hidden
                className="absolute inset-x-0 -bottom-px h-24 w-full fill-hill lg:h-36"
            >
                <path d="M0 96C260 130 480 112 760 60s470-60 680-16v116H0Z" />
            </svg>
        </section>
    );
}
