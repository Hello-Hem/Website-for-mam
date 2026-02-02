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
            <h2 className="event-title">{title}</h2>
            {image &&
                (
                    <img src={image} alt="image"></img>
                )
            }
            <p className="event-hosts">Hosts: {hosts.join(", ")}</p>
            <p className="event-hosts">{dates}</p>
            <p className="event-description">{description}</p>
            
            
        </div>
    );
}

