// components/Modal.jsx
export default function Modal({ producto, onClose }) {
  if (!producto) return null

  return (
    <div id="window-dialog" className="modal show" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close" onClick={onClose}>&times;</span>
        <img src={`/img/${producto.categoria}/${producto.img}`} alt={producto.tipo} />
        <h2>{producto.tipo}</h2>
        <p>{producto.marca}</p>
        <p>{producto.descripcion}</p>
        <p>{producto.tamaño}</p>
        <h3>{producto.precio} €</h3>
      </div>
    </div>
  )
}