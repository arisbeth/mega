import { Link, NavLink, useLocation } from 'react-router-dom'
import usePeekaboo from '../hooks/usePeekaboo.js'

const ITEMS = [
  { to: '/acerca-de', label: 'Acerca de' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Navigation() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [visible, setVisible] = usePeekaboo(!isHome)

  const mode = isHome ? 'is-home' : 'is-page'
  const peek = !isHome && !visible ? 'is-hidden' : ''

  return (
    <header
      className={`nav ${mode} ${peek}`}
      onMouseEnter={() => setVisible(true)}
      onFocus={() => setVisible(true)}
      onTouchStart={() => setVisible(true)}
    >
      <nav className="nav__inner" aria-label="Principal">
        <Link to="/" className="nav__logo" aria-label="Inicio">
          <img src="/logo.png" alt="Logo del estudio" />
        </Link>

        <ul className="nav__list">
          {ITEMS.map((item, i) => (
            <li key={item.to} style={{ '--i': i }}>
              <NavLink to={item.to} tabIndex={isHome ? 0 : -1}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <span className="nav__grip" aria-hidden="true" />
    </header>
  )
}
