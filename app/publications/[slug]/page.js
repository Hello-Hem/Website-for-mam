import publications from "../../../data/publications.json";
import { marked } from "marked";

export default async function PublicationDetail({ params }) {
  const { slug } = await params;

  const publication = publications.find(
    pub => pub.id === slug
  );

  if (!publication) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Publication not found</h1>
        <p>This page does not exsist</p>
      </div>
    );
  }

  return (

      <main >

        <section className="content publication-detail">
          <h1>{publication.title}</h1>

          <p className="publication-type">
            {publication.type}
          </p>

          <p className="publication-authors">
            {publication.authors.join(", ")}
          </p>

          <p className="publication-journal">
            {publication.journal}, vol. {publication.volume}, {publication.year}, pp. {publication.pages}
          </p>

          {/* DOI */}
          {publication.doi && (
            <p>
              DOI:{" "}
              <a
                href={publication.doi}
                target="_blank"
                rel="noopener noreferrer"
              >
                {publication.doi.replace("https://doi.org/", "")}
              </a>
            </p>
          )}
          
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

            {publication.data && (
              <a
                href={publication.data}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Data
              </a>
            )}

          {publication.abstract && (
                    <section>
                      <h2>Abstract</h2>
          
                      <div
                        className="award-text"
                        dangerouslySetInnerHTML={{
                          __html: marked(publication.abstract),
                        }}
                      />
                    </section>
                  )}
        </section>
      </main>
  );
}
