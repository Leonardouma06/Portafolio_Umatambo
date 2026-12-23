import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  return (
    <section className="dashboard-page">
      <div className="dashboard-top">
        <h2>Dashboard</h2>
        <div className="dashboard-actions">
          <Link to="/" className="btn-regresar">Regresar</Link>
          <Link to="/login">Cerrar sesión</Link>
        </div>
      </div>
      <p>Panel de control del portafolio.</p>
    </section>
  );
}

export default Dashboard;