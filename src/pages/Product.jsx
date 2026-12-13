import { useParams, Link } from 'react-router-dom'
import makeup from '../data/makeup.json'
import skincare from '../data/skincare.json'
import perfume from '../data/perfume.json'
import champus from '../data/champus.json'
import cepillos from '../data/cepillos.json'

const DATA = { makeup, skincare, perfume, champus, cepillos }

export default function Product({ onAdd, onFav, favoritos }) {
  const { categoria, id } = useParams()
  const lista = DATA[categoria]?.[categoria] ?? []
  const producto = lista.find((p) => p.id === Number(id))

  if (!producto) return <p>No existe</p>

  const { marca, tipo, precio, tamaño, img } = producto
  const esFav = favoritos.some((f) => f.categoria === producto.categoria && f.id === producto.id)
  return (

    <article className='productnp'>
      <img src={`/img/${categoria}/${img}`} alt={tipo} />
      {/* Right column: every text line stacks inside this div,
          because the article itself is a flex row of two items */}
      <div className='productnp-info'>
        <h1>{marca}</h1>
        <p>{tipo}</p>
        <p>{precio.toFixed(2)} €</p>
        <p>{tamaño}</p>
        <button className={esFav ? 'fav-btn active' : 'fav-btn'} onClick={() => onFav(producto)}>
          <i className={`fa fa-heart${esFav ? ' active' : ''}`}></i>
          {esFav ? 'En favoritos' : 'Añadir a favoritos'}
        </button>
        <Link to={`/categoria/${categoria}`}>Volver</Link>
        <button className='add-cart' onClick={() => onAdd(producto)}>Añadir al carrito</button>
      </div>
    </article>
  )
}
