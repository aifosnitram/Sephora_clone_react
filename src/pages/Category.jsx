import { useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import makeup from '../data/makeup.json'
import skincare from '../data/skincare.json'
import perfume from '../data/perfume.json'
import champus from '../data/champus.json'
import cepillos from '../data/cepillos.json'

const DATA = { makeup, skincare, perfume, champus, cepillos }

export default function Category() {
  const { slug } = useParams()
  const lista = DATA[slug]?.[slug] ?? []

  return (
    <section>
      <h1>{slug}</h1>
      <div className="grid">
        {lista.map((producto) => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  )
}