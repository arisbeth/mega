import { Link, useParams } from "react-router-dom";
import { getProject } from "../data/projects.js";

export default function Project() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <section className="container">
        <p className="lead">Este proyecto no existe.</p>
        <Link className="back" to="/proyectos">
          Volver a proyectos
        </Link>
      </section>
    );
  }

  return (
    <article className="container container--wide project">
      <Link className="back" to="/proyectos">
        &larr; Proyectos
      </Link>

      <div className="project__content">
        <header className="project__header">
          <h1 className="title">{project.name}</h1>
          <div className="project__description">
            <p>{project.year}</p>
            <p>{project.type}</p>
            <p>{project.location}</p>
            <p>{project.description}</p>
          </div>
        </header>

        {project.hero && (
          <div className="project__hero">
            <img
              src={project.hero}
              alt={`Vista principal de ${project.name}`}
            />
          </div>
        )}

        {project.gallery?.map((image, i) => (
          <div key={image} className={`project__shot project__shot--${i}`}>
            <img
              src={image}
              alt={`${project.name} - Vista ${i + 1}`}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </article>
  );
}
