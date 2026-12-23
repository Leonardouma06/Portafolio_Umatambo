import './Proyectos.css'

const proyectos = [
  {
    icono: '🎨',
    titulo: 'Vocación Creativa',
    texto:
      'Diseño y maquetación de interfaz web enfocada en la identidad visual, tipografía clara y estructura responsiva adaptada desde prototipos en Figma.',
    tags: '#HTML #CSS #Figma',
  },
  {
    icono: '🗂️',
    titulo: 'Sistema de Gestión Académica',
    texto:
      'Aplicación orientada a objetos conectada a una base de datos relacional para administrar registros, consultas estructuradas y reportes eficientes.',
    tags: '#Java #PostgreSQL #SQL',
  },
  {
    icono: '📈',
    titulo: 'Análisis Exploratorio de Datos',
    texto:
      'Procesamiento y visualización de conjuntos de datos reales mediante scripts en Python para extraer métricas clave y patrones útiles.',
    tags: '#Python #Pandas #Datos',
  },
]

function Proyectos() {
  return (
    <section className="seccion" id="proyectos">
      <h2 className="seccion-titulo">Proyectos y Prácticas Destacadas</h2>

      <div className="proyectos-grid">
        {proyectos.map((p) => (
          <article className="proyecto" key={p.titulo}>
            <div className="proyecto-cabecera">
              <span className="proyecto-icono">{p.icono}</span>
              <h3>{p.titulo}</h3>
            </div>

            <div className="proyecto-cuerpo">
              <p>{p.texto}</p>
              <div className="proyecto-pie">
                <span className="proyecto-tags">{p.tags}</span>
                <a href="#proyectos">Detalles ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Proyectos