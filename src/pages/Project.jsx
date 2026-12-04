import { Link, useParams } from 'react-router-dom'
import { getProject } from '../data/projects.js'

export default function Project() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return (
      <section className="container">
        <p className="lead">Este proyecto no existe.</p>
        <Link className="back" to="/proyectos">
          Volver a proyectos
        </Link>
      </section>
    )
  }

  return (
    <article className="container container--wide project">
      <Link className="back" to="/proyectos">
        Proyectos
      </Link>
      <header className="project__header">
        <h1 className="title">{project.name}</h1>
        <p className="lead">{project.meta}</p>
      </header>

      <div className="project__hero" role="img" aria-label={`Imagen de ${project.name}`} />

      <div className="project__body">
        <dl className="project__facts">
          <div>
            <dt>Ubicación</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Año</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Tipo</dt>
            <dd>{project.type}</dd>
          </div>
          <div>
            <dt>Superficie</dt>
            <dd>{project.area}</dd>
          </div>
        </dl>

        <div className="prose">
          <p>{project.description}</p>
          <ul className="project__notes">
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="project__gallery">
        {[0, 1, 2].map((i) => (
          <li
            key={i}
            className={`project__shot project__shot--${i}`}
            role="img"
            aria-label={`Vista ${i + 1} de ${project.name}`}
          />
        ))}
      </ul>
    </article>
  )
}
