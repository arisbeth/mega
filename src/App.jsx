import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navigation from './components/Navigation.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import Project from './pages/Project.jsx'
import Services from './pages/Services.jsx'
import Contact from './pages/Contact.jsx'

const pageMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
}

function Page({ children }) {
  return (
    <motion.main className="page" {...pageMotion}>
      {children}
    </motion.main>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <Navigation />
      {/* La home no tiene contenido: solo se ve la navegación */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={null} />
          <Route path="/acerca-de" element={<Page><About /></Page>} />
          <Route path="/proyectos" element={<Page><Projects /></Page>} />
          <Route path="/proyectos/:slug" element={<Page><Project /></Page>} />
          <Route path="/servicios" element={<Page><Services /></Page>} />
          <Route path="/contacto" element={<Page><Contact /></Page>} />
          <Route path="*" element={<Page><About /></Page>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
