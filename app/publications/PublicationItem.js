import Link from "next/link";
import PublicationsPage from "./page";

export default function PublicationItem({ publication }) {
  const {
    id,
    title,
    authors,
    journal,
    volume,
    year,
    pages,
    pdf
  } = publication;

  return (
    <div className="publication-item">
      <Link
        href={`/publications/${publication.id}`}
        className="publication-title"
      >
        {publication.title}
      </Link>

      <p className="publication-authors">
        {publication.authors.join(", ")}
      </p>

      <p className="publication-journal">
        {publication.journal}, vol. {volume}, {year}, pp. {pages}
      </p>
      {publication.pdf && (
      <div className="publication-buttons">
        <a
          href={publication.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          View PDF
        </a>
      </div>

      )}
    </div>
  );
}
