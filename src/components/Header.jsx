import { Link } from "react-router-dom";

function Header({ query, onQueryChange }) {
  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo-link">
          <h1 className="logo">SEPHORA</h1>
        </Link>

        <div className="search">
          <i className="fa fa-search"></i>
          <input
            type="text"
            placeholder="Busca un producto, una marca..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </div>

        <div className="header-icons">
          <div className="icon">
            <i className="fa fa-location-dot"></i>
          </div>
          <div className="icon">
            <i className="fa fa-user"></i>
          </div>
          <div className="icon">
            <i className="fa fa-heart"></i>
          </div>
          <Link to="/cesta" className="icon">
            <i className="fa fa-bag-shopping"></i>
          </Link>
        </div>
      </div>

      <nav className="menu">
        <ul className="nav-list">
          <li>
            <Link to="/">Inicio</Link>
          </li>
          <li>
            <Link to="/categoria/makeup">Maquillaje</Link>
          </li>
          <li>
            <Link to="/categoria/skincare">Tratamiento</Link>
          </li>
          <li>
            <Link to="/categoria/perfume">Perfume</Link>
          </li>
          <li>
            <Link to="/categoria/champus">Champús</Link>
          </li>
          <li>
            <Link to="/categoria/cepillos">Cepillos</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
