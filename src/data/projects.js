const PROJECTS = [
  {
    slug: 'casa-en-la-montana',
    name: 'Casa en la montaña',
    meta: 'Residencial, 2024',
    year: '2024',
    type: 'Residencial',
    location: 'Valle de Bravo',
    area: '280 m²',
    description:
      'Una casa anclada al terreno, abierta al bosque y cerrada al viento. El proyecto organiza la vida cotidiana alrededor de un patio interior y una secuencia de terrazas que siguen la pendiente.',
    notes: [
      'Estructura de concreto aparente y madera local.',
      'Orientación norte–sur para luz rasante y ventilación cruzada.',
      'Cubiertas verdes que continúan el perfil del cerro.',
    ],
  },
  {
    slug: 'pabellon-de-luz',
    name: 'Pabellón de luz',
    meta: 'Cultural, 2023',
    year: '2023',
    type: 'Cultural',
    location: 'Ciudad de México',
    area: '420 m²',
    description:
      'Un recinto ligero para exposiciones temporales. La cubierta filtra el sol y convierte el interior en un recinto de penumbra, sombras y silencio.',
    notes: [
      'Celosía de acero y vidrio laminado.',
      'Planta libre adaptable a distintos montajes.',
      'Umbral perimetral que media entre plaza y sala.',
    ],
  },
  {
    slug: 'oficinas-reforma',
    name: 'Oficinas Reforma',
    meta: 'Corporativo, 2023',
    year: '2023',
    type: 'Corporativo',
    location: 'Paseo de la Reforma',
    area: '1 150 m²',
    description:
      'Reconfiguración de una planta corporativa para privilegiar la luz natural, el silencio y recorridos claros. El programa se organiza en bandas de trabajo, reunión y descanso.',
    notes: [
      'Carpintería de roble y vidrio esmerilado.',
      'Núcleo de servicios que libera la fachada.',
      'Iluminación indirecta para jornadas largas.',
    ],
  },
  {
    slug: 'biblioteca-del-valle',
    name: 'Biblioteca del valle',
    meta: 'Público, 2022',
    year: '2022',
    type: 'Público',
    location: 'Valle de Chalco',
    area: '890 m²',
    description:
      'Una biblioteca de barrio pensada como plaza cubierta. Salas de lectura, taller y patio se encadenan bajo una cubierta continua que da sombra y reúne a la comunidad.',
    notes: [
      'Muros de block aparente y concreto pulido.',
      'Sala infantil abierta al jardín posterior.',
      'Circulación perimetral que evita pasillos cerrados.',
    ],
  },
  {
    slug: 'casa-patio',
    name: 'Casa patio',
    meta: 'Residencial, 2021',
    year: '2021',
    type: 'Residencial',
    location: 'Coyoacán',
    area: '190 m²',
    description:
      'Casa urbana organizada alrededor de un patio central. Las habitaciones se abren al interior y se cierran a la calle, recuperando la intimidad de la vivienda tradicional.',
    notes: [
      'Patio con agua y una higuera existente.',
      'Ladrillo recocido y pisos de pasta.',
      'Habitaciones en planta alta con balcones al patio.',
    ],
  },
  {
    slug: 'taller-de-ceramica',
    name: 'Taller de cerámica',
    meta: 'Comercial, 2020',
    year: '2020',
    type: 'Comercial',
    location: 'Tepoztlán',
    area: '160 m²',
    description:
      'Un taller-showroom donde producir, exhibir y vender. La nave se abre al huerto y concentra hornos, mesas de trabajo y una sala de muestra bajo la misma cubierta.',
    notes: [
      'Nave de claro libre con luz cenital.',
      'Piso de concreto bruñido para trabajo pesado.',
      'Volumen de venta separado por un muro de barro.',
    ],
  },
]

export function getProjects() {
  return PROJECTS
}

export function getProject(slug) {
  return PROJECTS.find((project) => project.slug === slug)
}
