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
        <p className="">Instagram: @hache_mega</p>
        <p className="">Email: hector92mega@gmail.com</p>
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
