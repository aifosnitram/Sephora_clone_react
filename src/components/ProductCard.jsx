// Link comes from the router: it changes the URL without reloading the page
import { Link } from "react-router-dom";

// One card. It receives a single product object (prop `producto`) and draws it.
function ProductCard({ producto, onAdd, onVer, onFav, favoritos = [], onClose }) {
  const esFavorito = favoritos.some(
    (f) => f.categoria === producto.categoria && f.id === producto.id,
  );

  return (
    // article is the visual card; the className is the hook the old CSS uses
    <article className="product">
      <span className="badge">{producto.categoria}</span>
      <i
        className={`fa fa-heart heart${esFavorito ? " active" : ""}`}
        onClick={() => onFav(producto)}
      ></i>

      <Link to={`/producto/${producto.categoria}/${producto.id}`} onClick={onClose}>
        <img
          src={`/img/${producto.categoria}/${producto.img}`}
          alt={producto.tipo}
          
        />
        <p className="product-name">{producto.tipo}</p>
        <p>{producto.marca}</p>
        <p className="price">{producto.precio} €</p>
      </Link>
      <button className="ver-detalles" onClick={() => onVer(producto)}>
        Ver detalles
      </button>
      <button className="add-cart" onClick={() => onAdd(producto)}>
        Añadir al carrito
      </button>
    </article>
  );
}

export default ProductCard;
