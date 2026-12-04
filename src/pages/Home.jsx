import { Link } from "react-router-dom";
import { TODOS } from "../data/productos.js";
import ProductCard from "../components/ProductCard.jsx";

const CATEGORIAS = ["makeup", "skincare", "perfume", "champus", "cepillos"];

export default function Home({ query, onAdd, onVer, favoritos, onFav }) {
  const buscando = query.trim() !== "";

  const resultados = TODOS.filter((p) =>
    `${p.marca} ${p.tipo}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section>
      <h1>{buscando ? "Resultados" : "Categorías"}</h1>

      {buscando ? (
        <div className="product-grid">
          {resultados.map((p) => (
            <ProductCard
              key={`${p.categoria}-${p.id}`}
              producto={p}
              onAdd={onAdd}
              onVer={onVer}
              onFav={onFav}
              favoritos={favoritos}
            />
          ))}
        </div>
      ) : (
        <ul>
          {CATEGORIAS.map((slug) => (
            <li key={slug}>
              <Link to={`/categoria/${slug}`}>{slug}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
