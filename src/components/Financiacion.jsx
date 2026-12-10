import { useState } from 'react'
import { MODELOS, PLANES, calcularPlan } from '../data/casas'
import Precio from './Precio'

const BENEFICIOS = [
  { icono: '%', titulo: 'Anticipo', texto: 'Entrás con un adelanto y el resto lo pagás en cuotas.' },
  { icono: '▦', titulo: 'Cuotas fijas', texto: 'Sabés desde el día uno cuánto pagás por mes.' },
  { icono: '$', titulo: 'En pesos', texto: 'El plan se arma en moneda local, sin sorpresas.' },
  { icono: '✓', titulo: 'Sin vueltas', texto: 'Contanos tu caso y armamos el plan que te sirve.' },
]

const ETAPAS = [
  { pct: 15, texto: 'Reserva' },
  { pct: 25, texto: 'Firma' },
  { pct: 25, texto: 'Inicio de obra' },
  { pct: 35, texto: 'Saldo en 12 cuotas', destacado: true },
]

export default function Financiacion({ seleccion, onSeleccionar }) {
  const [cuotas, setCuotas] = useState(48)
  const modelo = MODELOS[seleccion]
  const plan = calcularPlan(modelo, cuotas)
  const progreso = (seleccion / (MODELOS.length - 1)) * 100

  return (
    <section id="financiacion" className="finance">
      <div className="wrap finance__grid">
        <div className="finance__texto">
          <span className="kicker kicker--light">Financiación</span>
          <h2>
            Tu cuota, <em>antes de preguntar.</em>
          </h2>
          <p className="finance__lead">
            Hasta 60 cuotas fijas para dejar de pagar alquiler y empezar a pagar lo tuyo.
          </p>
          <ul className="beneficios">
            {BENEFICIOS.map((b) => (
              <li key={b.titulo}>
                <span className="beneficios__icono" aria-hidden="true">{b.icono}</span>
                <div>
                  <strong>{b.titulo}</strong>
                  <p>{b.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="simu">
          <div className="simu__top">
            <span>Simulá tu plan</span>
            <strong>
              {modelo.m2} <small>m²</small>
            </strong>
          </div>

          <input
            type="range"
            className="simu__range"
            min="0"
            max={MODELOS.length - 1}
            step="1"
            value={seleccion}
            onChange={(e) => onSeleccionar(Number(e.target.value))}
            style={{ '--p': `${progreso}%` }}
            aria-label="Superficie de la casa"
            aria-valuetext={`${modelo.m2} metros cuadrados`}
          />
          <div className="simu__extremos">
            <span>{MODELOS[0].m2} m²</span>
            <span>{MODELOS.at(-1).m2} m²</span>
          </div>

          <div className="seg seg--4" role="radiogroup" aria-label="Cantidad de cuotas">
            {PLANES.map((n) => (
              <button
                key={n}
                role="radio"
                aria-checked={cuotas === n}
                className={cuotas === n ? 'is-on' : ''}
                onClick={() => setCuotas(n)}
              >
                {n}
              </button>
            ))}
          </div>

          <p className="simu__label">{cuotas} cuotas fijas de</p>
          <Precio value={plan.cuota} className="simu__cuota" />

          <dl className="ficha__lista">
            <div>
              <dt>Anticipo</dt>
              <dd><Precio value={plan.anticipo} /></dd>
            </div>
            <div>
              <dt>Precio de contado</dt>
              <dd><Precio value={plan.contado} /></dd>
            </div>
            <div>
              <dt>Total financiado</dt>
              <dd><Precio value={plan.anticipo + plan.cuota * cuotas} /></dd>
            </div>
          </dl>

          <button className="btn btn--wa" type="button">Pedir este plan</button>
          <p className="legal">Valores ficticios de demostración. No constituyen una oferta.</p>
        </div>
      </div>

      <div className="wrap etapas">
        <div className="etapas__texto">
          <h3>También: plan por etapas</h3>
          <p>Pagás a medida que avanza la obra. Las condiciones se confirman al consultar.</p>
        </div>
        <div className="etapas__barras">
          {ETAPAS.map((e) => (
            <div key={e.texto} className={`etapa ${e.destacado ? 'etapa--dark' : ''}`} style={{ flexGrow: e.pct }}>
              <strong>{e.pct}%</strong>
              <span>{e.texto}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
