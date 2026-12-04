import { useParams, Link } from 'react-router-dom'
import makeup from '../data/makeup.json'
import skincare from '../data/skincare.json'
import perfume from '../data/perfume.json'
import champus from '../data/champus.json'
import cepillos from '../data/cepillos.json'

const DATA = { makeup, skincare, perfume, champus, cepillos }

export default function Product() {
  const { categoria, id } = useParams()
  const lista = DATA[categoria]?.[categoria] ?? []
  const producto = lista.find((p) => p.id === Number(id))

  if (!producto) return <p>No existe</p>

  const { marca, tipo, precio, tamaño, img } = producto
  return (
    <article className='productnp'>
      <img src={`/img/${categoria}/${img}`} alt={tipo} />
      <h1>{marca}</h1>
      <p>{tipo}</p>
      <p>{precio} €</p>
      <p>{tamaño}</p>
      <Link to={`/categoria/${categoria}`}>Volver</Link>
    </article>
  )
}