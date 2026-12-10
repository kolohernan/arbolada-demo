import { useAnimatedNumber } from '../hooks/useAnimatedNumber'
import { pesos } from '../data/casas'

export default function Precio({ value, className }) {
  const n = useAnimatedNumber(value)
  return <span className={className}>{pesos(n)}</span>
}
