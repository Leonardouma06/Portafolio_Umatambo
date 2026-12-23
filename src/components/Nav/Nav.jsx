import { Link, useLocation } from 'react-router-dom';
import './Nav.css';

function Nav() {
  const { pathname } = useLocation();
  const enInicio = pathname === '/';
  const seccion = (hash) => (enInicio ? hash : `/${hash}`);

  return (
    <header className="nav">
      <h1 className="nav-logo">
        <Link to="/" className="nav-logo-link">
          Desarrollador <span>de</span> Software
        </Link>
      </h1>

      <nav className="nav-links">
        <a href={seccion('#sobre-mi')}>Sobre mí</a>
        <a href={seccion('#areas')}>Áreas de interés</a>
        <a href={seccion('#proyectos')}>Proyectos</a>
        <a href={seccion('#contactos')} className="nav-contacto">Contactos</a>
        <Link to="/login">Login</Link>
        <Link to="/register">Registro</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}

export default Nav;