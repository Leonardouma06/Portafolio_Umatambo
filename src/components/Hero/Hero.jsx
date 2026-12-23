import cohete from '../../assets/cohete.png'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="sobre-mi">
      <img src={cohete} alt="Lanzamiento de cohete" className="hero-img" />
      <div className="hero-texto">
        <span className="hero-badge">Estudiante EPN • Abierto a colaborar</span>
        <h2>
          Hola, soy <span className="rojo">Leonardo Umatambo</span>
        </h2>
        <p>
          Estudiante de Desarrollo de Software en la{' '}
          <span className="rojo">Escuela Politécnica Nacional (EPN)</span>. Me
          gusta la tecnología y quiero seguir aprendiendo distintas ramas
          buscando nuevos retos, proyectos colaborativos y oportunidades para
          seguir aprendiendo y aportando soluciones prácticas.
        </p>
        <div className="hero-botones">
          <a href="#proyectos" className="hero-btn hero-btn-rojo">Ver Proyectos ↓</a>
          <a href="#contactos" className="hero-btn hero-btn-oscuro">Contactar</a>
        </div>
      </div>
    </section>
  )
}

export default Hero