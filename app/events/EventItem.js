import Link from "next/link";

export default function EventItem({ event }){
    const {
        id,
        title,
        hosts,
        dates,
        description,
        image
    } = event;

    return (
        <div className="event-item">
            <Link
                href={`/events/${event.id}`}
                className="event-title"
            >
                {title}
            </Link>
        </div>
    );
}

