import projects from "../../../data/projects.json";
import { marked } from "marked";
import Image from "next/image";
import Publications from "../../publications/page";

export default async function ProjectDetail({ params }) {
  const { slug } = await params;

  const project = projects.find((pro) => pro.id === slug);

  if (!project) {
    return (
      <div style={{ padding: "40px" }}>
        <h1>Project not found</h1>
        <p>This page does not exsists</p>
      </div>
    );
  }

  return (
    <main>
      <section className="content project-detail">
        <h1>{project.title}</h1>

        <h2>Overview</h2>
        <p className="project-overview">{project.overview}</p>
        {project.award && (
          <section className="award-section">
            <h2>Awards</h2>

            <div
              className="award-text"
              dangerouslySetInnerHTML={{
                __html: marked(project.award.description),
              }}
            />

            {project.award.image && (
              <figure>
                <Image
                  src={project.award.image}
                  alt="Award image"
                  width={700}
                  height={450}
                />
                {project.award.caption && (
                  <figcaption>{project.award.caption}</figcaption>
                )}
              </figure>
            )}
          </section>
        )}
        
      </section>
        <div className="publications-in-project"><Publications /></div>
    </main>
  );
}
