// Todos los datos son INVENTADOS para la demo. Empresa ficticia.
export const MODELOS = [
  { id: 'm22', m2: 22, dorm: 0, banos: 1, nombre: 'Monoambiente' },
  { id: 'm28', m2: 28, dorm: 1, banos: 1, nombre: 'Refugio' },
  { id: 'm32', m2: 32, dorm: 1, banos: 1, nombre: 'Brote' },
  { id: 'm38', m2: 38, dorm: 2, banos: 1, nombre: 'Ceibo' },
  { id: 'm44', m2: 44, dorm: 2, banos: 1, nombre: 'Lapacho' },
  { id: 'm50', m2: 50, dorm: 2, banos: 1, nombre: 'Tala' },
  { id: 'm56', m2: 56, dorm: 3, banos: 1, nombre: 'Aromo' },
  { id: 'm64', m2: 64, dorm: 3, banos: 2, nombre: 'Quebracho' },
  { id: 'm72', m2: 72, dorm: 3, banos: 2, nombre: 'Algarrobo' },
  { id: 'm86', m2: 86, dorm: 4, banos: 2, nombre: 'Arrayán' },
]

export const PLANES = [24, 36, 48, 60]

// Reglas de precio inventadas: precio por m2, anticipo fijo y un recargo por plazo.
const PRECIO_M2 = 345000
const ANTICIPO = 0.45
const RECARGO = { 24: 1.22, 36: 1.34, 48: 1.47, 60: 1.62 }

export function calcularPlan(modelo, cuotas) {
  const contado = Math.round((modelo.m2 * PRECIO_M2) / 1000) * 1000
  const anticipo = Math.round(contado * ANTICIPO)
  const saldo = contado - anticipo
  const cuota = Math.round((saldo * RECARGO[cuotas]) / cuotas)
  return { contado, anticipo, cuota, cuotas }
}

export const pesos = (n) =>
  '$' + Math.round(n).toLocaleString('es-AR', { maximumFractionDigits: 0 })
