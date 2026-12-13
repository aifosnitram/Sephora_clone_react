import { Link } from "react-router-dom";
import { DATA, TODOS } from "../data/productos.js";
import ProductCard from "../components/ProductCard.jsx";

const CATEGORIAS = ["makeup", "skincare", "perfume", "champus", "cepillos"];
const NOMBRES = { makeup: "Maquillaje", skincare: "Cuidado facial", perfume: "Perfumes", champus: "Champús", cepillos: "Cepillos" };

export default function Home({ query, onAdd, onVer, favoritos, onFav, onClose }) {
  const buscando = query.trim() !== "";

  const resultados = TODOS.filter((p) =>
    `${p.marca} ${p.tipo}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-products">
            <img src="/img/SW_DESKTOP_KBEAUTYNEW.avif" alt="Novedades" />
          </div>
          <div className="hero-card">
            <h2>Descuento</h2>
            <p>SEPHORA10</p>
            <p>10% en tu primera compra</p>
          </div>
        </div>
      </section>
      <div className="product-grid dos">
        {TODOS.slice(11, 13).map((p) => (
          <ProductCard
            key={`${p.categoria}-${p.id}`}
            producto={p}
            onAdd={onAdd}
            onVer={onVer}
            onFav={onFav}
            favoritos={favoritos}
            onClose={onClose}
          />
        ))}
      </div>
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
                onClose={onClose}

              />
            ))}
          </div>
        ) : (
          <ul className="category-grid">
            {CATEGORIAS.map((slug) => (
              <li key={slug}>
                <Link to={`/categoria/${slug}`}>
                  <img src={`/img/${slug}/${DATA[slug][slug][0].img}`} alt={NOMBRES[slug]} />
                  {NOMBRES[slug]}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
