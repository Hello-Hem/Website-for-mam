import News from "./components/News";

export default function Home() {
  return (
    <div>
      <main>
        <section className="content">
          <div className="new-container">
          <div>
            <h1>About me</h1>

            <p className="subtitle">
              Social psychologist exploring how we perceive others and what that
              means for attitudes, behaviors, and social dynamics.
            </p>

            <p>
              I am a <strong>postdoctoral researcher</strong> and{" "}
              <strong>adjunct professor of social psychology</strong> at the
              University of Milano-Bicocca.
            </p>

            <p>
              My interests include{" "}
              <strong>
                gender stereotypes, socioeconomic inequality, and food
                sustainability
              </strong>.
            </p>
          </div>
          <div className="news">
            <News />
          </div>
        </div>
        </section>
        
      </main>
    </div>
  );
}
