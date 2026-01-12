import Link from "next/link";

export default function ProjectItem({ project }) {
    const {
        id,
        title,
        description
    } = project;
    return (
        <div className="publication-item">
            <div>
                <Link
                href={`/projects/${project.id}`}
                className="project-title"
                >
                    {title}
                </Link>
                <p className="project-description">{description}</p>
            </div>
        </div>
    );
}