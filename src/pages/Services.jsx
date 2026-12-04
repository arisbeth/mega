const SERVICES = [
  ['Diseño arquitectónico', 'Del concepto al proyecto ejecutivo, para obra nueva y ampliaciones.'],
  ['Interiorismo', 'Espacios interiores, mobiliario y materiales pensados junto con la arquitectura.'],
  ['Remodelación', 'Renovación de construcciones existentes respetando su carácter.'],
  ['Dirección de obra', 'Supervisión y coordinación en sitio hasta la entrega.'],
]

export default function Services() {
  return (
    <section className="container">
      <h1 className="title">Servicios</h1>
      <dl className="services">
        {SERVICES.map(([name, text]) => (
          <div key={name} className="services__row">
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
