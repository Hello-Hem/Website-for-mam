import events from "../../data/events.json";
import EventItem from "./EventItem";

export default function Events() {
    return (
        <>
              <main>
                <section className="content">
                <h1>Events</h1>

                {events.map(eve => (
                  <EventItem key = {eve.id} event = {eve} />
                ))}
    
            </section>
              </main>
            </>
    );
}