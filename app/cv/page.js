export default function CV() {
  return (
    <>
      <main className="container two-column">

        <section className="content">
          <h1>CV</h1>
          <p className="subtitle">
            Embedded version of my full academic CV.
          </p>

          <iframe
            src="/cs-rimjhim.pdf"
            width="100%"
            height="800"
            className="cv-frame"
          />
        </section>
      </main>
    </>
  );
}
