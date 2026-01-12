import publications from "../../data/publications.json";
import PublicationItem from "./PublicationItem";

export default function PublicationsPage() {
  return (
    <div>
      <main>
        <section className="content">
          <h1>Publications</h1>

          <p className="subtitle">
            Below is a list of my research publications, linked to their full texts and,
            when available, accompanying posters.
          </p>

          <div className="notice">
            ⚠️ Please read this <a href="#">copyright notice</a> before proceeding.
          </div>

          {publications.map(pub => (
            <PublicationItem key={pub.id} publication={pub} />
          ))}
        </section>
      </main>
    </div>
  );
}
