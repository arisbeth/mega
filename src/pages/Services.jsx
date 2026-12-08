const SERVICES = [
  [
    "Arquitectura y remodelación",
    "Proyecto arquitectónico y ejecutivo para obra nueva, remodelaciones y renovaciones de casas, departamentos, espacios comerciales y de oficina",
  ],
  [
    "Diseño y visualización",
    "Propuestas de distribución y ambientes  cálidos y funcionales. Imágenes realistas para decidir con seguridad: ve cómo quedará tu espacio antes de iniciar la obra.",
  ],
];

export default function Services() {
  return (
    <section className="container">
      <h1 className="title text-center">Servicios</h1>
      <dl className="services">
        {SERVICES.map(([name, text]) => (
          <div key={name} className="services__row">
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
