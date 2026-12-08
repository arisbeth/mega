const PROJECTS = [
  {
    slug: "vivienda-estudio-apartamento",
    name: "VIVIENDA ESTUDIO APARTAMENTO",
    year: "2022",
    type: "Residencial",
    location: "Morelia, Michoacán",
    description:
      "Este proyecto combina una arquitectura contemporánea de líneas limpias con una fuerte conexión visual y natural con su entorno boscoso y montañoso. En acabado blanco, elevado sobre un terreno inclinado con vistas abiertas hacia el paisaje natural y arbolado.",
    hero: "/images/projects/vivienda-estudio/hero.jpg",
    gallery: [
      "/images/projects/vivienda-estudio/gallery-01.jpg",
      "/images/projects/vivienda-estudio/gallery-02.jpg",
      "/images/projects/vivienda-estudio/gallery-03.jpg",
      "/images/projects/vivienda-estudio/gallery-04.jpg",
    ],
  },
  {
    slug: "remodelacion-de-fachada-y-construccion-de-cisterna",
    name: "REMODELACIÓN DE FACHADA Y CONSTRUCCION DE CISTERNA",
    year: "2024",
    type: "Remodelación y Construcción",
    location: "Morelia, Michoacán",
    description:
      "Remodelación de fachada y construcción de cisterna en vivienda unifamiliar.",
    hero: "/images/projects/remodelacion-fachada/hero.jpg",
    gallery: [
      "/images/projects/remodelacion-fachada/gallery-01.jpg",
      "/images/projects/remodelacion-fachada/gallery-02.jpg",
      "/images/projects/remodelacion-fachada/gallery-03.jpg",
    ],
  },
  {
    slug: "proyecto-torre-de-oficinas",
    name: "PROYECTO TORRE DE OFICINAS",
    year: "2022",
    type: "Comercial",
    location: "Morelia, Michoacán",
    description: "Torre de oficinas en zona comercial de Morelia.",
    hero: "/images/projects/torre-oficinas/hero.png",
    gallery: [
      "/images/projects/torre-oficinas/gallery-01.png",
      "/images/projects/torre-oficinas/gallery-02.png",
      "/images/projects/torre-oficinas/gallery-03.png",
      "/images/projects/torre-oficinas/gallery-04.jpg",
      "/images/projects/torre-oficinas/gallery-05.png",
    ],
  },
  {
    slug: "diseño-de-mobiliario-infantil",
    name: "DISEÑO DE MOBILIARIO INFANTIL",
    year: "2025",
    type: "Mobiliario",
    location: "Tlanepantla Estado de México",
    description:
      "Mobiliario solicitado por matrimonio de profesionistas que tuvieron a su primer hija.",
    hero: "/images/projects/mobiliario-infantil/hero.png",
    gallery: [
      "/images/projects/mobiliario-infantil/gallery-01.png",
      "/images/projects/mobiliario-infantil/gallery-02.png",
      "/images/projects/mobiliario-infantil/gallery-03.png",
    ],
  },
  {
    slug: "diseño-de-mobiliario-y-cubiertas-de-cocina",
    name: "DISEÑO DE MOBILIARIO Y CUBIERTAS DE COCINA",
    year: "2026",
    type: "Remodelación y Diseño de Mobiliario",
    location: "Benito Juárez, Ciudad de México",

    hero: "/images/projects/mobiliario-cocina/hero.png",
    gallery: [
      "/images/projects/mobiliario-cocina/gallery-01.png",
      "/images/projects/mobiliario-cocina/gallery-02.png",
      "/images/projects/mobiliario-cocina/gallery-03.png",
    ],
  },
  {
    slug: "propuesta-casa-habitación-6x16-metros",
    name: "PROPUESTA CASA HABITACIÓN 6X16 METROS",
    year: "2026",
    type: "Diseño Arquitectónico",
    location: "Morelia, Michoacán",
    hero: "/images/projects/propuesta-casa/hero.jpg",
    gallery: [
      "/images/projects/propuesta-casa/gallery-01.png",
      "/images/projects/propuesta-casa/gallery-02.png",
      "/images/projects/propuesta-casa/gallery-03.png",
      "/images/projects/propuesta-casa/gallery-04.png",
      "/images/projects/propuesta-casa/gallery-05.png",
    ],
  },
];

export function getProjects() {
  return PROJECTS;
}

export function getProject(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}
