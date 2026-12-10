// Dibuja un plano simple a partir de los m2 y la cantidad de dormitorios.
// No es un plano real: es una ilustración generada con SVG.
const W = 420
const H = 270
const PAD = 18

function Cama({ x, y, w, h, doble }) {
  const bw = Math.min(w * 0.55, doble ? 56 : 36)
  const bh = Math.min(h * 0.6, 64)
  const bx = x + (w - bw) / 2
  const by = y + 10
  return (
    <g className="plano__mueble">
      <rect x={bx} y={by} width={bw} height={bh} rx="4" />
      <rect x={bx + 4} y={by + 4} width={bw - 8} height={12} rx="3" className="plano__almohada" />
    </g>
  )
}

export default function Plano({ modelo }) {
  // Proporción: las casas más grandes son más anchas.
  const ratio = 1.25 + modelo.m2 / 140
  const ancho = Math.sqrt(modelo.m2 * ratio)
  const fondo = modelo.m2 / ancho
  const escala = Math.min((W - PAD * 2) / ancho, (H - PAD * 2 - 16) / fondo)
  const w = ancho * escala
  const h = fondo * escala
  const x0 = (W - w) / 2
  const y0 = (H - h - 16) / 2

  const ambientes = []
  const estarW = modelo.dorm === 0 ? w * 0.68 : w * 0.44
  ambientes.push({ x: x0, y: y0, w: estarW, h, label: modelo.dorm === 0 ? 'Estar · cocina · dormir' : 'Estar · cocina', tipo: 'estar' })

  const restoX = x0 + estarW
  const restoW = w - estarW
  if (modelo.dorm === 0) {
    ambientes.push({ x: restoX, y: y0, w: restoW, h: h * 0.55, label: 'Baño', tipo: 'bano' })
    ambientes.push({ x: restoX, y: y0 + h * 0.55, w: restoW, h: h * 0.45, label: 'Guardado', tipo: 'paso' })
  } else {
    const dormH = h * 0.6
    const dW = restoW / modelo.dorm
    for (let i = 0; i < modelo.dorm; i++) {
      ambientes.push({ x: restoX + dW * i, y: y0, w: dW, h: dormH, label: `Dorm. ${i + 1}`, tipo: 'dorm', doble: i === 0 })
    }
    const banoW = restoW / (modelo.banos === 2 ? 2.4 : 2.6)
    for (let b = 0; b < modelo.banos; b++) {
      ambientes.push({ x: restoX + banoW * b, y: y0 + dormH, w: banoW, h: h - dormH, label: 'Baño', tipo: 'bano' })
    }
    ambientes.push({ x: restoX + banoW * modelo.banos, y: y0 + dormH, w: restoW - banoW * modelo.banos, h: h - dormH, label: 'Paso', tipo: 'paso' })
  }

  return (
    <svg className="plano" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Plano ilustrativo de ${modelo.m2} m2`}>
      <defs>
        <pattern id="grilla" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0V14" fill="none" className="plano__grilla" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#grilla)" />
      <g key={modelo.id} className="plano__casa">
        {ambientes.map((a, i) => (
          <g key={i}>
            <rect x={a.x} y={a.y} width={a.w} height={a.h} className={`plano__amb plano__amb--${a.tipo}`} />
            {a.tipo === 'dorm' && <Cama x={a.x} y={a.y} w={a.w} h={a.h} doble={a.doble} />}
            {a.tipo === 'estar' && (
              <g className="plano__mueble">
                <rect x={a.x + 12} y={a.y + a.h - 64} width={Math.min(90, a.w - 24)} height={30} rx="6" />
                <rect x={a.x + a.w - 40} y={a.y + 12} width={28} height={Math.min(80, a.h - 70)} rx="3" />
              </g>
            )}
            {a.w > 40 && (
              <text x={a.x + a.w / 2} y={a.y + a.h - 10} className="plano__label" textAnchor="middle">
                {a.label}
              </text>
            )}
          </g>
        ))}
        <rect x={x0} y={y0} width={w} height={h} className="plano__muro" />
        <text x={x0 + w / 2} y={y0 + h + 15} className="plano__cota" textAnchor="middle">
          {ancho.toFixed(1)} m × {fondo.toFixed(1)} m
        </text>
      </g>
    </svg>
  )
}
