import { useState } from 'react'
import Casas from './components/Casas'
import Financiacion from './components/Financiacion'

export default function App() {
  // Estado compartido: el modelo elegido en "Casas" se refleja en el simulador y viceversa.
  const [seleccion, setSeleccion] = useState(4)

  return (
    <>
      <nav className="top">
        <a href="#" className="logo">
          <span className="logo__mark" aria-hidden="true">▲</span>
          <span>
            ARBOLADA<small>casas de madera</small>
          </span>
        </a>
        <div className="top__links">
          <a href="#casas">Casas y precios</a>
          <a href="#financiacion">Financiación</a>
        </div>
        <a href="#financiacion" className="btn btn--sm">Consultar</a>
      </nav>

      <main>
        <Casas seleccion={seleccion} onSeleccionar={setSeleccion} />
        <Financiacion seleccion={seleccion} onSeleccionar={setSeleccion} />
      </main>

      <footer className="foot">
        Demo de diseño · Arbolada es una empresa ficticia · Precios y modelos inventados.
      </footer>
    </>
  )
}
