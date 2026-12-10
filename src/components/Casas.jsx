import { useState } from 'react'
import { MODELOS, PLANES, calcularPlan } from '../data/casas'
import Plano from './Plano'
import Precio from './Precio'

const dormTexto = (d) => (d === 0 ? 'Monoambiente' : `${d} dorm.`)

export default function Casas({ seleccion, onSeleccionar }) {
  const [cuotas, setCuotas] = useState(48)
  const modelo = MODELOS[seleccion]
  const plan = calcularPlan(modelo, cuotas)

  return (
    <section id="casas" className="section section--cream">
      <div className="wrap">
        <header className="head">
          <span className="kicker">Modelos</span>
          <h2>
            Elegí <em>tu casa.</em>
          </h2>
          <p>Diez medidas para arrancar. Tocá una y mirá el plano, el anticipo y la cuota.</p>
        </header>

        <div className="chips" role="tablist" aria-label="Superficie de la casa">
          {MODELOS.map((m, i) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={i === seleccion}
              className={`chip ${i === seleccion ? 'is-on' : ''}`}
              onClick={() => onSeleccionar(i)}
            >
              <strong>{m.m2} m²</strong>
              <span>{dormTexto(m.dorm)}</span>
            </button>
          ))}
        </div>

        <article className="ficha">
          <div className="ficha__plano">
            <span className="ficha__tag">Plano ilustrativo</span>
            <Plano modelo={modelo} />
          </div>

          <div className="ficha__datos">
            <p className="ficha__modelo">Modelo {modelo.nombre}</p>
            <h3>Casa de {modelo.m2} m²</h3>
            <p className="ficha__specs">
              {dormTexto(modelo.dorm)} · {modelo.banos} {modelo.banos > 1 ? 'baños' : 'baño'} · Llave en mano
            </p>

            <div className="seg" role="radiogroup" aria-label="Cantidad de cuotas">
              {PLANES.slice(0, 3).map((n) => (
                <button
                  key={n}
                  role="radio"
                  aria-checked={cuotas === n}
                  className={cuotas === n ? 'is-on' : ''}
                  onClick={() => setCuotas(n)}
                >
                  {n} cuotas
                </button>
              ))}
            </div>

            <p className="ficha__label">{cuotas} cuotas fijas de</p>
            <Precio value={plan.cuota} className="ficha__cuota" />

            <dl className="ficha__lista">
              <div>
                <dt>Anticipo</dt>
                <dd><Precio value={plan.anticipo} /></dd>
              </div>
              <div>
                <dt>Precio de contado</dt>
                <dd><Precio value={plan.contado} /></dd>
              </div>
            </dl>

            <a className="btn btn--light" href="#financiacion">Simular otro plan →</a>
            <p className="legal">Valores ficticios de demostración.</p>
          </div>
        </article>
      </div>
    </section>
  )
}
