import { Link } from "react-router-dom";
import { getProjects } from "../data/projects.js";

export default function Projects() {
  return (
    <section className="container container--wide">
      <h1 className="title text-center">Proyectos</h1>

      <ul className="grid">
        {getProjects().map((p, i) => (
          <li key={p.slug} className={`card card--${i % 3}`}>
            <Link to={`/proyectos/${p.slug}`} className="card__link">
              <div className="card__image">
                {p.hero && (
                  <img
                    src={p.hero}
                    alt={`Imagen de ${p.name}`}
                    loading="lazy"
                  />
                )}
              </div>

              <h2 className="card__name">{p.name}</h2>
              <p className="card__meta">{p.meta}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
