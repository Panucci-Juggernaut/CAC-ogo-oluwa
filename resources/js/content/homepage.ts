/**
 * All homepage content. Edit this file to change what the page says.
 *
 * Anything with `isPlaceholder: true` is shown with a "To be confirmed" tag.
 * Replace the text and remove that line once the church confirms the details.
 */

export interface Confirmable {
    isPlaceholder?: true;
}

export interface ServiceSession {
    name: string;
    time: string;
    /** Length in hours. Sets the length of the day's ray in the artwork. */
    hours: number;
    description: string;
}

export interface ServiceDay {
    day: string;
    sessions: ServiceSession[];
}

export interface Leader {
    name: string;
    role: string;
}

export interface Ministry extends Confirmable {
    name: string;
    description: string;
}

export interface ChurchEvent extends Confirmable {
    title: string;
    date: string;
    time: string;
    place: string;
}

export interface Message extends Confirmable {
    title: string;
    speaker: string;
    date: string;
    scripture: { text: string; reference: string; translation: string };
}

export interface VisitNote extends Confirmable {
    question: string;
    answer: string;
}

const address = '7, Ayedun Street, Bariga, Lagos State';

export const church = {
    name: 'CAC Ògo Olúwa',
    fullName: 'Christ Apostolic Church, Glory of God',
    address,
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    phone: { label: '0903 970 3003', href: 'tel:+2349039703003' },
    email: {
        label: 'ogooluwa.cac@gmail.com',
        href: 'mailto:ogooluwa.cac@gmail.com',
    },
};

const sundayService: ServiceSession = {
    name: 'Sunday service',
    time: '8am to 12 noon',
    hours: 4,
    description: 'Our main service of the week, with worship and preaching.',
};

export const mainService = { day: 'Sunday', ...sundayService };

export const hero = {
    welcome: 'Arise, shine. Come and worship with us in Bariga, Lagos.',
};

/** Listed from Sunday, the first day of the church's week. */
export const serviceDays: ServiceDay[] = [
    {
        day: 'Sunday',
        sessions: [
            {
                name: 'Prayer meeting',
                time: '7am to 8am',
                hours: 1,
                description: 'We pray together before the service begins.',
            },
            sundayService,
        ],
    },
    {
        day: 'Monday',
        sessions: [
            {
                name: 'Bible study',
                time: '6pm to 8pm',
                hours: 2,
                description: 'Reading and discussing the Bible together.',
            },
        ],
    },
    {
        day: 'Tuesday',
        sessions: [
            {
                name: 'Breakthrough prayer meeting',
                time: '6pm to 8pm',
                hours: 2,
                description: 'An evening of prayer after the working day.',
            },
        ],
    },
    {
        day: 'Wednesday',
        sessions: [
            {
                name: 'Do Not Chase Me Away from the Place of Joy',
                time: '9am to 12 noon',
                hours: 3,
                description: 'Our midweek morning programme.',
            },
        ],
    },
    {
        day: 'Thursday',
        sessions: [
            {
                name: 'Seed of Glory prayer meeting',
                time: '6am to 7am',
                hours: 1,
                description: 'Early morning prayer to start the day.',
            },
        ],
    },
    {
        day: 'Friday',
        sessions: [
            {
                name: 'Pregnant women’s prayer meeting',
                time: '10am to 12 noon',
                hours: 2,
                description: 'Prayer with and for expectant mothers.',
            },
        ],
    },
    {
        day: 'Saturday',
        sessions: [
            {
                name: 'Choir meeting',
                time: '5pm to 7pm',
                hours: 2,
                description: 'The choir meets ahead of Sunday.',
            },
        ],
    },
];

export const about = {
    introduction: [
        'We are a Christ Apostolic Church congregation in Bariga, Lagos. Our name, Ògo Olúwa, is Yoruba for “Glory of God”.',
        'There is something on at church every day of the week, from early morning prayer to evening Bible study. Sunday service is the best place to start.',
    ],
    leaders: [
        { name: 'L/E Funke Olanrewaju', role: 'Lead minister' },
        { name: 'Matthew Olugbade', role: 'Pastor in charge' },
    ] satisfies Leader[],
    leadersWelcome: {
        text: 'A welcome message from our leaders will appear here.',
        isPlaceholder: true,
    } as { text: string } & Confirmable,
};

export const ministries: Ministry[] = [
    {
        name: 'Choir',
        description: 'Meets every Saturday, 5pm to 7pm.',
    },
    {
        name: 'Men',
        description: 'About the men’s group and when it meets.',
        isPlaceholder: true,
    },
    {
        name: 'Women',
        description: 'About the women’s group and when it meets.',
        isPlaceholder: true,
    },
    {
        name: 'Youth',
        description: 'About the youth group and when it meets.',
        isPlaceholder: true,
    },
    {
        name: 'Children',
        description: 'About the children’s group and when it meets.',
        isPlaceholder: true,
    },
];

/** Leave empty to show a short note instead. */
export const events: ChurchEvent[] = [
    {
        title: 'Name of the first event',
        date: 'Event date',
        time: 'Start time',
        place: 'Venue',
        isPlaceholder: true,
    },
    {
        title: 'Name of the second event',
        date: 'Event date',
        time: 'Start time',
        place: 'Venue',
        isPlaceholder: true,
    },
];

/** Set to null to leave the section's sermon details out. */
export const latestMessage: Message | null = {
    title: 'Sermon title',
    speaker: 'Speaker’s name',
    date: 'Date preached',
    scripture: {
        text: 'Arise, shine; for thy light is come, and the glory of the LORD is risen upon thee.',
        reference: 'Isaiah 60:1',
        translation: 'King James Version',
    },
    isPlaceholder: true,
};

export const visitNotes: VisitNote[] = [
    {
        question: 'When should I arrive?',
        answer: 'Sunday service starts at 8am. Come at 7am if you would like to join the prayer meeting first.',
    },
    {
        question: 'How long is the service?',
        answer: 'Sunday service runs until 12 noon.',
    },
    {
        question: 'What about children, parking and dress?',
        answer: 'Guidance for first-time visitors will appear here.',
        isPlaceholder: true,
    },
];

export const sections = {
    services: { id: 'service-times', label: 'Service times' },
    about: { id: 'about', label: 'About' },
    ministries: { id: 'ministries', label: 'Ministries' },
    events: { id: 'events', label: 'Events' },
    message: { id: 'message', label: 'Message' },
    visit: { id: 'visit', label: 'Plan your visit' },
} as const;

/** Section links, without "Plan your visit", which is always its own button. */
export const sectionLinks = [
    sections.services,
    sections.about,
    sections.ministries,
    sections.events,
    sections.message,
];
