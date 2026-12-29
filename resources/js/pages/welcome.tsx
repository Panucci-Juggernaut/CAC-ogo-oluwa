import { Head } from '@inertiajs/react';
import { About } from '@/components/home/about';
import { Hero } from '@/components/home/hero';
import { LatestMessage } from '@/components/home/latest-message';
import { Ministries } from '@/components/home/ministries';
import { PlanYourVisit } from '@/components/home/plan-your-visit';
import { ServiceTimes } from '@/components/home/service-times';
import { SiteFooter } from '@/components/home/site-footer';
import { SiteHeader } from '@/components/home/site-header';
import { UpcomingEvents } from '@/components/home/upcoming-events';

export default function Welcome() {
    return (
        <>
            <Head title="Service times and visitor information" />
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-background focus:px-4 focus:py-3"
            >
                Skip to main content
            </a>
            <SiteHeader />
            <main id="main" tabIndex={-1} className="outline-none">
                <Hero />
                <ServiceTimes />
                <About />
                <Ministries />
                <UpcomingEvents />
                <LatestMessage />
                <PlanYourVisit />
            </main>
            <SiteFooter />
        </>
    );
}
