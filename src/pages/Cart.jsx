export default function Cart({ carrito, setCarrito }) {
  const total = carrito.reduce((suma, p) => suma + p.precio * p.cantidad, 0)

  function cambiarCantidad(id, categoria, delta) {
    setCarrito((actual) =>
      actual
        .map((p) =>
          p.id === id && p.categoria === categoria
            ? { ...p, cantidad: p.cantidad + delta }
            : p
        )
        .filter((p) => p.cantidad > 0)
    )
  }

  function eliminar(id, categoria) {
    setCarrito((actual) =>
      actual.filter((p) => !(p.id === id && p.categoria === categoria))
    )
  }

  if (carrito.length === 0) return <p>Tu cesta está vacía.</p>

  return (
    <section className="cesta-layout">
  <div className="cesta-items">
    <h2>Cesta</h2>
    {carrito.map((p) => (
      <div className="product-card" key={`${p.categoria}-${p.id}`}>
        <div className="product-info">
          <h3>{p.marca} {p.tipo}</h3>
          <p className="price">{p.precio} €</p>
          <p>Cantidad: {p.cantidad}</p>
          <button onClick={() => cambiarCantidad(p.id, p.categoria, -1)}>-</button>
          <button onClick={() => cambiarCantidad(p.id, p.categoria, 1)}>+</button>
        </div>
        <button className="btn-remove" onClick={() => eliminar(p.id, p.categoria)}>
          Eliminar
        </button>
      </div>
    ))}
  </div>

  <aside className="cesta-summary">
    <h3>Resumen del pedido</h3>
    <p>Subtotal: <span>{total.toFixed(2)} €</span></p>
    <button className="btn-confirmar">CONFIRMAR</button>
  </aside>
</section>
  )
}