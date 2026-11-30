function ProductCard({ producto }) {
  return (
    <article className="card">
      <img src={`/img/${producto.categoria}/${producto.img}`} alt={producto.tipo} />
      <h3>{producto.marca}</h3>
      <p>{producto.tipo}</p>
      <p>{producto.precio} €</p>
    </article>
  );
}

export default ProductCard;