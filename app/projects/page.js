import ProjectItem from "./ProjectItem";
import projects from "../../data/projects.json";

export default function Projects({ params }) {

  return (
    <>
      <main>

        <section className="content">
          <h1>Projects</h1>

          <p className="subtitle">Below is a list of my research projects, including, when available, associated publications, awards, and related news or updates. More details can be accessed by clicking on each project.</p>

          {projects.map(pro => (
            <ProjectItem key={pro.id} project={pro} />
          ))}
        </section>
      </main>
    </>
  );
}
