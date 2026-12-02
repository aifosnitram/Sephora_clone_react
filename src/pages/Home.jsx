import { Link } from 'react-router-dom'

const CATEGORIAS = ['makeup', 'skincare', 'perfume', 'champus', 'cepillos']

export default function Home() {
  return (
    <section>
      <h1>Categorías</h1>
      <ul>
        {CATEGORIAS.map((slug) => (
          <li key={slug}>
            <Link to={`/categoria/${slug}`}>{slug}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}