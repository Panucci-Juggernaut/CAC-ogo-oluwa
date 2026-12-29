/**
 * Simplified drawing of the Christ Apostolic Church emblem: the shepherd's
 * crook, the fold and the yellow banner inside a black ring.
 * Replace with the church's own artwork when it is available.
 */
export function ChurchLogo({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 64 64" aria-hidden className={className}>
            <circle cx="32" cy="32" r="31" fill="#fff" />
            <path
                d="M5.5 38C15 32 24 33 32 36s18 3 26.5-1A27 27 0 0 1 5.5 38Z"
                fill="#1e5b37"
            />
            <circle
                cx="32"
                cy="32"
                r="28.5"
                fill="none"
                stroke="#14231a"
                strokeWidth="4"
            />
            <path
                d="M24 47V20a7.5 7.5 0 0 1 15 0v3"
                fill="none"
                stroke="#a3212b"
                strokeWidth="4.5"
                strokeLinecap="round"
            />
            <g fill="#fff">
                <circle cx="37" cy="37" r="4.5" />
                <circle cx="42" cy="35.5" r="4.5" />
                <circle cx="46" cy="38" r="4" />
                <circle cx="41" cy="39.5" r="4" />
            </g>
            <circle cx="50" cy="35.5" r="2.8" fill="#14231a" />
            <path
                d="M39 42v4M45 42v4"
                stroke="#14231a"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
            <path
                d="M4 47h56l-3.5 4.500L60 56H4l3.5-4.500Z"
                fill="#f5e663"
                stroke="#14231a"
                strokeWidth="2"
                strokeLinejoin="round"
            />
        </svg>
    );
}
