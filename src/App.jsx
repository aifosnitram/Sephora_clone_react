import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home.jsx";
import Category from "./pages/Category.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Header from "./components/Header.jsx";
import Modal from "./components/Modal.jsx";

// App only decides which page answers which URL; each page does the work.
function App() {
  const [query, setQuery] = useState("");
  const [detalle, setDetalle] = useState(null);
  const [carrito, setCarrito] = useState(() =>
    JSON.parse(localStorage.getItem("carrito") ?? "[]"),
  );
  const [favoritos, setFavoritos] = useState(() =>
    JSON.parse(localStorage.getItem("favoritos") ?? "[]"),
  );
  const cerrarDetalle = () => setDetalle(null);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  useEffect(() => {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
  }, [favoritos]);

  const unidades = carrito.reduce((acc, p) => acc + p.cantidad, 0);

  function anadirAlCarrito(producto) {
    setCarrito((actual) => {
      const existe = actual.find(
        (p) => p.categoria === producto.categoria && p.id === producto.id,
      );
      if (existe) {
        return actual.map((p) =>
          p === existe ? { ...p, cantidad: p.cantidad + 1 } : p,
        );
      }
      return [...actual, { ...producto, cantidad: 1 }];
    });
  }

  function alternarFavorito(producto) {
    setFavoritos((actual) => {
      const existe = actual.some(
        (f) => f.categoria === producto.categoria && f.id === producto.id,
      );
      return existe
        ? actual.filter(
            (f) =>
              !(f.categoria === producto.categoria && f.id === producto.id),
          )
        : [...actual, { id: producto.id, categoria: producto.categoria }];
    });
  }

  return (
    <>
      <Header
        query={query}
        onQueryChange={setQuery}
        unidades={unidades}
        numFavoritos={favoritos.length}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              query={query}
              onAdd={anadirAlCarrito}
              onVer={setDetalle}
              favoritos={favoritos}
              onFav={alternarFavorito}
              onClose={cerrarDetalle}
            />
          }
        />
        <Route
          path="/categoria/:slug"
          element={
            <Category
              query={query}
              onAdd={anadirAlCarrito}
              onVer={setDetalle}
              favoritos={favoritos}
              onFav={alternarFavorito}
              onClose={cerrarDetalle}
            />
          }
        />
        <Route path="/producto/:categoria/:id" element={<Product onAdd={anadirAlCarrito} onFav={alternarFavorito} favoritos={favoritos} />} />
        <Route
          path="/carrito"
          element={<Cart carrito={carrito} setCarrito={setCarrito} />}
        />
      </Routes>
      <Modal producto={detalle} onClose={cerrarDetalle} />
    </>
  );
}

export default App;
