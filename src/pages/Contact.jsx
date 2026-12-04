import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    // TODO: conectar con tu servicio de correo (Formspree, EmailJS, backend propio)
    setSent(true)
  }

  return (
    <section className="container">
      <h1 className="title">Contacto</h1>
      <p className="lead">Cuéntanos sobre tu proyecto y te respondemos pronto.</p>

      {sent ? (
        <p className="notice" role="status">Mensaje enviado. Gracias por escribirnos.</p>
      ) : (
        <form className="form" onSubmit={onSubmit}>
          <label>
            Nombre
            <input type="text" name="nombre" required autoComplete="name" />
          </label>
          <label>
            Correo
            <input type="email" name="correo" required autoComplete="email" />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" rows="5" required />
          </label>
          <button type="submit">Enviar mensaje</button>
        </form>
      )}

      <p className="contact-info">
        hola@estudio.com<br />
        +52 55 0000 0000
      </p>
    </section>
  )
}
