import './Ramas.css'

const ramas = [
  {
    icono: '🖥️',
    titulo: 'Diseño de Interfaces',
    texto: 'Creación de sitios responsivos, prototipado visual y experiencias de usuario limpias y funcionales.',
    tags: [
      { nombre: 'HTML5 / CSS3', color: 'azul' },
      { nombre: 'JavaScript', color: '' },
      { nombre: 'Figma', color: 'rojo' },
    ],
  },
  {
    icono: '🧩',
    titulo: 'Programación Orientada a Objetos',
    texto: 'Estructuración de lógica sólida, modularidad, buenas prácticas y arquitectura de aplicaciones.',
    tags: [
      { nombre: 'Java', color: 'rojo' },
      { nombre: 'POO', color: '' },
      { nombre: 'Git', color: '' },
    ],
  },
  {
    icono: '🗄️',
    titulo: 'Bases de Datos',
    texto: 'Modelado entidad-relación, normalización, integridad de datos y optimización de consultas.',
    tags: [
      { nombre: 'PostgreSQL', color: 'azul' },
      { nombre: 'SQL', color: '' },
      { nombre: 'Modelado', color: '' },
    ],
  },
  {
    icono: '📊',
    titulo: 'Análisis de Datos',
    texto: 'Exploración y limpieza de conjuntos de datos, junto con fundamentos de conectividad y redes.',
    tags: [
      { nombre: 'Python', color: 'rojo' },
      { nombre: 'Pandas', color: '' },
      { nombre: 'Redes', color: '' },
    ],
  },
]

function Ramas() {
  return (
    <section className="seccion" id="areas">
      <h2 className="seccion-titulo">Ramas de la tecnología que estoy aprendiendo</h2>
      <div className="ramas-grid">
        {ramas.map((rama) => (
          <article className="ramas-card" key={rama.titulo}>
            <div className="ramas-icono">{rama.icono}</div>
            <h3>{rama.titulo}</h3>
            <p>{rama.texto}</p>
            <div className="ramas-tags">
              {rama.tags.map((tag) => (
                <span className={`ramas-tag ${tag.color}`} key={tag.nombre}>
                  {tag.nombre}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Ramas