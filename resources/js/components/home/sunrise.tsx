import { serviceDays } from '@/content/homepage';
import type { ServiceDay } from '@/content/homepage';

const sun = { x: 320, y: 380, radius: 104 };
const degreesBetweenRays = 25;

export function hoursOf({ sessions }: ServiceDay): number {
    return sessions.reduce((total, session) => total + session.hours, 0);
}

/**
 * One ray for each day of the week. Sunday points straight up, with Thursday
 * to Saturday on its left and Monday to Wednesday on its right. A ray's length
 * shows how many hours the church meets that day.
 */
export function Sunrise({ className }: { className?: string }) {
    return (
        <svg
            viewBox="40 14 560 426"
            aria-hidden
            className={className}
            fill="var(--banner)"
        >
            <g className="sunrise-sun">
                {serviceDays.map((serviceDay, index) => {
                    const position = index > 3 ? index - 7 : index;
                    const length = 36 + hoursOf(serviceDay) * 40;
                    const base = sun.y - sun.radius - 18;

                    return (
                        <g
                            key={serviceDay.day}
                            transform={`rotate(${position * degreesBetweenRays} ${sun.x} ${sun.y})`}
                        >
                            <path
                                className="sunrise-ray"
                                style={{
                                    transformOrigin: `${sun.x}px ${base}px`,
                                }}
                                d={`M${sun.x - 13} ${base}L${sun.x - 21} ${base - length}h42L${sun.x + 13} ${base}Z`}
                            />
                        </g>
                    );
                })}
                <circle cx={sun.x} cy={sun.y} r={sun.radius} />
            </g>
        </svg>
    );
}
