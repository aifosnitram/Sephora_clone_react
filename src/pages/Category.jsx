import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import makeup from "../data/makeup.json";
import skincare from "../data/skincare.json";
import perfume from "../data/perfume.json";
import champus from "../data/champus.json";
import cepillos from "../data/cepillos.json";

const DATA = { makeup, skincare, perfume, champus, cepillos };

export default function Category({ query, onAdd, onVer, onFav, favoritos, onClose }) {
  const { slug } = useParams();
  const lista = DATA[slug]?.[slug] ?? [];

  const filtrada = lista.filter((p) =>
    `${p.marca} ${p.tipo}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <section>
      <h1>{slug}</h1>
      <div className="product-grid">
        {filtrada.map((producto) => (
          <ProductCard
            key={producto.id}
            producto={producto}
            onAdd={onAdd}
            onVer={onVer}
            onFav={onFav}
            favoritos={favoritos}
            onClose={onClose}
          />
        ))}
      </div>
    </section>
  );
}
