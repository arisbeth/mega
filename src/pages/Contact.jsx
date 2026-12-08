import { Link, useParams } from "react-router-dom";

export default function Contact() {
  return (
    <section className="container text-center">
      <h1 className="title">Contacto</h1>
      {/* <p className="lead">
        Hablemos de tu proyecto
        <br />
        Escríbeme por WhatsApp y agendamos una consulta o cotización. <br />
        Atiendo proyectos en toda la Ciudad de México.
      </p> */}
      <div className="contact-info">
        <Link
          className=""
          to="https://www.instagram.com/hache_mega/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram: @hache_mega
        </Link>
        <Link
          className=""
          to="mailto:hector92mega@gmail.com?subject=Consulta%20|%20Cotizaci%C3%B3n&body=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita%20para%20una%20consulta%20o%20cotizaci%C3%B3n"
        >
          Email: hector92mega@gmail.com
        </Link>
      </div>
      <Link
        className="contact-btn"
        to="https://wa.me/+525538844578?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita%20para%20una%20consulta%20o%20cotizaci%C3%B3n"
        target="_blank"
        rel="noopener noreferrer"
      >
        Escribir por WhatsApp
      </Link>
    </section>
  );
}
