// Link comes from the router: it changes the URL without reloading the page
import { Link } from 'react-router-dom'

// One card. It receives a single product object (prop `producto`) and draws it.
function ProductCard({ producto }) {
  return (
    // article is the visual card; the className is the hook the old CSS uses
    <article className="card">
      {/* the whole card behaves as a link to the product page */}
      <Link to={`/producto/${producto.categoria}/${producto.id}`}>
        {/* the image lives in /public/img/<categoria>/<file> */}
        <img src={`/img/${producto.categoria}/${producto.img}`} alt={producto.tipo} />
        <h3>{producto.marca}</h3>
        <p>{producto.tipo}</p>
        <p>{producto.precio} €</p>
      </Link>
    </article>
  );
}

export default ProductCard;