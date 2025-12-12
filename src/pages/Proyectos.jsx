import React, { useState, useEffect } from 'react';
import '../assent/styles/Proyectos.css';
import { 
  FaProjectDiagram,
  FaArrowLeft, 
  FaArrowRight, 
  FaExternalLinkAlt,
  FaGithub,
  FaCode,
  FaDesktop,
  FaDatabase,
  FaGamepad,
  FaImages,
  FaRobot,
  FaCalculator,
  FaStar,
  FaHeart,
  FaRocket,
  FaLayerGroup,
  FaShieldAlt,
  FaTimes,
  FaExpand,
  FaList,
  FaCheck,
  FaPlay,
  FaInfoCircle,
  FaCog  // ¡AGREGA ESTA LÍNEA!
} from 'react-icons/fa';

// Importar las imágenes de proyectos
import hospitalImg from '../assent/img/imagen35.png';
import satImg from '../assent/img/imagen36.png';
import dragonballImg from '../assent/img/imagen37.png';
import pokemonImg from '../assent/img/imagen38.jpg';
import autosImg from '../assent/img/imagen39.jpg';
import sistemaSolarImg from '../assent/img/imagen40.png';
import transpiladorImg from '../assent/img/imagen41.png';
import arbolExpresionesImg from '../assent/img/imagen42.png';

const Proyectos = () => {
  // Datos de los proyectos
  const proyectos = [
    {
      id: 1,
      nombre: "Sistema Hospitalario",
      imagen: hospitalImg,
      descripcion: "Sistema integral para gestión hospitalaria que permite registrar pacientes, doctores, citas médicas y usuarios. Implementa autenticación segura, dashboard administrativo y reportes estadísticos.",
      enlace: "https://github.com/LewisGarces/HOSPITAL-REACT",
      tecnologias: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      tipo: "Sistema Web",
      nivel: "Avanzado",
      color: "#4CAF50",
      caracteristicas: [
        "Registro de pacientes y doctores",
        "Gestión de citas médicas",
        "Dashboard administrativo",
        "Autenticación JWT segura",
        "Reportes estadísticos en tiempo real",
        "Sistema de notificaciones",
        "Historial médico digital",
        "Agenda de consultas"
      ],
      detalles: [
        "Arquitectura MVC moderna",
        "API REST con Express.js",
        "Base de datos MongoDB con Mongoose",
        "Frontend en React con Hooks",
        "Autenticación JWT con refresh tokens",
        "Dashboard con gráficos Chart.js",
        "Responsive design con Material-UI",
        "Deploy en Vercel y Heroku"
      ],
      icono: <FaDatabase />,
      demoUrl: "https://github.com/LewisGarces/HOSPITAL-REACT"
    },
    {
      id: 2,
      nombre: "Sistema SAT - Coordinación Jurídica",
      imagen: satImg,
      descripcion: "Sistema de información para la coordinación jurídica y auditoría del SAT. Administra equipos de cómputo, datos personales, impresoras, IPs, resguardos y colaboradores.",
      enlace: "https://github.com/MisaelJuarez/proyecto_final_SAT",
      tecnologias: ["PHP", "MySQL", "Bootstrap", "JavaScript", "AJAX"],
      tipo: "Sistema Empresarial",
      nivel: "Avanzado",
      color: "#2196F3",
      caracteristicas: [
        "Gestión de inventario TI",
        "Control de resguardos",
        "Administración de usuarios",
        "Reportes automáticos",
        "Sistema de tickets",
        "Dashboard de métricas",
        "Backup automático",
        "Roles y permisos"
      ],
      detalles: [
        "Desarrollado en PHP nativo",
        "Base de datos MySQL con relaciones complejas",
        "Interfaz con Bootstrap 5",
        "AJAX para actualizaciones en tiempo real",
        "Sistema de autenticación personalizado",
        "Generación de reportes PDF",
        "Importación/exportación Excel",
        "Logs de auditoría detallados"
      ],
      icono: <FaShieldAlt />,
      demoUrl: "https://github.com/MisaelJuarez/proyecto_final_SAT"
    },
    {
      id: 3,
      nombre: "Dragon Ball Z Game",
      imagen: dragonballImg,
      descripcion: "Videojuego interactivo de Dragon Ball Z con sistema de combate, semillas del ermitaño, niveles de poder y personajes icónicos de la serie.",
      enlace: "https://github.com/LewisGarces/UNIDAD-2-GAME-FRONTEND.git",
      tecnologias: ["HTML5", "CSS3", "JavaScript", "Canvas API", "Game Physics"],
      tipo: "Videojuego",
      nivel: "Intermedio",
      color: "#FF9800",
      caracteristicas: [
        "Sistema de combate real-time",
        "Semillas del ermitaño",
        "Niveles de poder progresivos",
        "Sprites y animaciones",
        "Múltiples personajes jugables",
        "Sistema de poder Ki",
        "Efectos visuales especiales",
        "Música y efectos de sonido"
      ],
      detalles: [
        "Canvas API para renderizado",
        "Física de juego personalizada",
        "Spritesheets animados",
        "Sistema de colisiones",
        "Inteligencia artificial básica",
        "Sistema de partículas",
        "Manejadores de eventos",
        "Optimización de rendimiento"
      ],
      icono: <FaGamepad />,
      demoUrl: "https://github.com/LewisGarces/UNIDAD-2-GAME-FRONTEND.git"
    },
    {
      id: 4,
      nombre: "Pokédex Interactiva",
      imagen: pokemonImg,
      descripcion: "Reproductor y enciclopedia Pokémon que muestra el Pokédex completo con características detalladas, estadísticas, evoluciones y datos de cada Pokémon.",
      enlace: "https://github.com/LewisGarces/URLAUDIO.git",
      tecnologias: ["React", "PokéAPI", "CSS Modules", "Axios", "React Router"],
      tipo: "Aplicación Web",
      nivel: "Intermedio",
      color: "#E91E63",
      caracteristicas: [
        "Búsqueda de Pokémon",
        "Datos detallados y estadísticas",
        "Evoluciones y tipos",
        "Diseño responsive",
        "Favoritos y colecciones",
        "Comparación de Pokémon",
        "Modo día/noche",
        "Filtros avanzados"
      ],
      detalles: [
        "Consumo de PokéAPI REST",
        "React con componentes funcionales",
        "CSS Modules para estilos",
        "React Router para navegación",
        "Context API para estado global",
        "LocalStorage para favoritos",
        "Lazy loading de imágenes",
        "Optimización de performance"
      ],
      icono: <FaStar />,
      demoUrl: "https://github.com/LewisGarces/URLAUDIO.git"
    },
    {
      id: 5,
      nombre: "Sistema de Inventario de Autos",
      imagen: autosImg,
      descripcion: "Plataforma para gestión de inventario de automóviles con operaciones CRUD completas, administración de usuarios y sistema de roles.",
      enlace: "https://github.com/LewisGarces/PROYECTO-FINAL-SUITS.git",
      tecnologias: ["Java", "Spring Boot", "MySQL", "Thymeleaf", "Bootstrap"],
      tipo: "Sistema de Inventario",
      nivel: "Avanzado",
      color: "#9C27B0",
      caracteristicas: [
        "CRUD completo de autos",
        "Administración de usuarios",
        "Sistema de roles",
        "Reportes PDF/Excel",
        "Historial de movimientos",
        "Alertas de stock bajo",
        "Múltiples sucursales",
        "Control de proveedores"
      ],
      detalles: [
        "Arquitectura Spring MVC",
        "Spring Security para autenticación",
        "JPA/Hibernate para ORM",
        "Thymeleaf como motor de plantillas",
        "Bootstrap 5 para interfaz",
        "Spring Data para repositorios",
        "Validación de datos",
        "Testing con JUnit"
      ],
      icono: <FaLayerGroup />,
      demoUrl: "https://github.com/LewisGarces/PROYECTO-FINAL-SUITS.git"
    },
    {
      id: 6,
      nombre: "Galería del Sistema Solar",
      imagen: sistemaSolarImg,
      descripcion: "Explorador interactivo del sistema solar que muestra planetas, satélites, cometas con características detalladas, órbitas y datos científicos.",
      enlace: "https://github.com/LewisGarces/GALERIAS-UNIDAD-3.git",
      tecnologias: ["JavaScript", "Three.js", "WebGL", "CSS3", "NASA API"],
      tipo: "Aplicación Educativa",
      nivel: "Intermedio",
      color: "#00BCD4",
      caracteristicas: [
        "Visualización 3D interactiva",
        "Datos científicos reales",
        "Órbitas y movimientos",
        "Modos de visualización",
        "Zoom y rotación 360°",
        "Comparación planetaria",
        "Información detallada",
        "Modo realidad aumentada"
      ],
      detalles: [
        "Three.js para gráficos 3D",
        "WebGL para aceleración",
        "NASA API para datos reales",
        "Sistema de partículas para estrellas",
        "Animaciones con GSAP",
        "Post-processing effects",
        "Responsive Web Design",
        "Optimización de assets"
      ],
      icono: <FaImages />,
      demoUrl: "https://github.com/LewisGarces/GALERIAS-UNIDAD-3.git"
    },
    {
      id: 7,
      nombre: "Transpilador JS → PHP",
      imagen: transpiladorImg,
      descripcion: "Herramienta que convierte código JavaScript a PHP automáticamente, manteniendo la lógica y estructura del código original.",
      enlace: "https://lewisgarces.github.io/UNIDAD-4-LYAII-PROYECTO/",
      tecnologias: ["JavaScript", "PHP", "ANTLR", "Compiladores", "AST"],
      tipo: "Herramienta de Desarrollo",
      nivel: "Avanzado",
      color: "#795548",
      caracteristicas: [
        "Conversión automática",
        "Mantenimiento de lógica",
        "Sintaxis compatible",
        "Validación de código",
        "Resaltado de sintaxis",
        "Comparación lado a lado",
        "Exportación de código",
        "Historial de conversiones"
      ],
      detalles: [
        "Uso de ANTLR para parsing",
        "Árbol de sintaxis abstracta (AST)",
        "Visitor pattern para transformaciones",
        "Sistema de reglas de conversión",
        "Manejo de excepciones",
        "Testing con casos complejos",
        "Optimización de código generado",
        "Documentación automática"
      ],
      icono: <FaRobot />,
      demoUrl: "https://lewisgarces.github.io/UNIDAD-4-LYAII-PROYECTO/"
    },
    {
      id: 8,
      nombre: "Árbol de Expresiones",
      imagen: arbolExpresionesImg,
      descripcion: "Aplicación que convierte expresiones matemáticas en árboles de expresiones visuales y genera recorridos en preorden, inorden y postorden.",
      enlace: "#",
      tecnologias: ["JavaScript", "D3.js", "Algoritmos", "Estructuras de Datos", "SVG"],
      tipo: "Aplicación Educativa",
      nivel: "Intermedio",
      color: "#FF5722",
      caracteristicas: [
        "Visualización de árboles",
        "Recorridos (pre/in/post)",
        "Validación de expresiones",
        "Exportación de resultados",
        "Animación de recorridos",
        "Múltiples formatos de entrada",
        "Historial de expresiones",
        "Comparación de algoritmos"
      ],
      detalles: [
        "D3.js para visualizaciones SVG",
        "Algoritmos de parsing de expresiones",
        "Estructuras de datos personalizadas",
        "Animaciones con requestAnimationFrame",
        "Sistema de coordenadas para nodos",
        "Exportación a PNG/SVG",
        "Responsive design",
        "Documentación interactiva"
      ],
      icono: <FaCalculator />,
      demoUrl: "#"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState(false);

  // Navegación
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % proyectos.length);
      setIsTransitioning(false);
    }, 400);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + proyectos.length) % proyectos.length);
      setIsTransitioning(false);
    }, 400);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, 400);
  };

  const currentProyecto = proyectos[currentIndex];

  // Funciones para modales
  const handleDemoClick = () => {
    setShowDemoModal(true);
    document.body.style.overflow = 'hidden';
  };

  const handleDetailsClick = () => {
    setShowDetailsModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowDemoModal(false);
    setShowDetailsModal(false);
    setFullscreenImage(false);
    document.body.style.overflow = 'auto';
  };

  // Prevenir scroll cuando los modales están abiertos
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Manejar tecla Escape para cerrar modales
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    if (showDemoModal || showDetailsModal) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showDemoModal, showDetailsModal]);

  return (
    <div className="proyectos-container">
      {/* Encabezado */}
      <div className="proyectos-header">
        <div className="proyectos-title-section">
          <FaProjectDiagram className="proyectos-main-icon" />
          <h1 className="proyectos-title">Proyectos Destacados</h1>
        </div>
        <p className="proyectos-subtitle">
          Una colección de mis mejores proyectos de desarrollo web y software
        </p>
        <div className="proyectos-stats">
          <div className="stat-item">
            <span className="stat-number">{proyectos.length}</span>
            <span className="stat-label">Proyectos</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">6</span>
            <span className="stat-label">Tecnologías</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Completados</span>
          </div>
        </div>
      </div>

      {/* Carrusel Principal */}
      <div className="carousel-wrapper">
        <button 
          className="carousel-nav-btn prev-btn"
          onClick={prevSlide}
          disabled={isTransitioning}
          aria-label="Proyecto anterior"
        >
          <FaArrowLeft />
        </button>

        <div className="carousel-slide">
          <div className={`proyecto-card ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Imagen del Proyecto */}
            <div className="proyecto-image-container">
              <div className="image-wrapper">
                <img 
                  src={currentProyecto.imagen} 
                  alt={`Screenshot ${currentProyecto.nombre}`}
                  className="proyecto-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="image-fallback" style="color: ${currentProyecto.color};">
                        <FaDesktop />
                        <span>${currentProyecto.nombre}</span>
                      </div>
                    `;
                  }}
                />
                <div className="image-overlay" style={{ background: `linear-gradient(180deg, transparent 0%, ${currentProyecto.color}40 100%)` }}></div>
                <div className="image-badge" style={{ backgroundColor: currentProyecto.color }}>
                  {currentProyecto.icono}
                  <span>{currentProyecto.tipo}</span>
                </div>
                <button 
                  className="expand-image-btn"
                  onClick={handleDemoClick}
                  aria-label="Ver imagen en pantalla completa"
                >
                  <FaExpand />
                </button>
              </div>
            </div>

            {/* Contenido del Proyecto */}
            <div className="proyecto-content">
              <div className="proyecto-header">
                <h2 className="proyecto-name">{currentProyecto.nombre}</h2>
                <div className="proyecto-meta">
                  <span className="proyecto-level" style={{ color: currentProyecto.color }}>
                    <FaStar /> {currentProyecto.nivel}
                  </span>
                  <div className="proyecto-tech">
                    {currentProyecto.tecnologias.slice(0, 3).map((tech, index) => (
                      <span key={index} className="tech-tag" style={{ backgroundColor: `${currentProyecto.color}20` }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="proyecto-description">{currentProyecto.descripcion}</p>

              {/* Características */}
              <div className="proyecto-features">
                <h4 className="features-title">
                  <FaCode style={{ color: currentProyecto.color }} />
                  Características principales
                </h4>
                <div className="features-grid">
                  {currentProyecto.caracteristicas.slice(0, 4).map((feature, index) => (
                    <div key={index} className="feature-card">
                      <div className="feature-icon" style={{ backgroundColor: currentProyecto.color }}>
                        {index + 1}
                      </div>
                      <span className="feature-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enlaces y Acciones */}
              <div className="proyecto-actions">
                <a 
                  href={currentProyecto.enlace} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="proyecto-link"
                  style={{ backgroundColor: currentProyecto.color }}
                >
                  <FaGithub />
                  <span>Ver en GitHub</span>
                  <FaExternalLinkAlt className="link-icon" />
                </a>
                <div className="action-buttons">
                  <button 
                    className="action-btn demo-btn" 
                    style={{ borderColor: currentProyecto.color }}
                    onClick={handleDemoClick}
                  >
                    <FaPlay />
                    <span>Ver Demo</span>
                  </button>
                  <button 
                    className="action-btn details-btn"
                    onClick={handleDetailsClick}
                  >
                    <FaList />
                    <span>Ver Detalles</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          className="carousel-nav-btn next-btn"
          onClick={nextSlide}
          disabled={isTransitioning}
          aria-label="Siguiente proyecto"
        >
          <FaArrowRight />
        </button>

        {/* Indicadores */}
        <div className="carousel-indicators">
          {proyectos.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
              onClick={() => goToSlide(index)}
              style={{ 
                backgroundColor: index === currentIndex ? proyectos[index].color : 'rgba(255, 255, 255, 0.3)',
                borderColor: index === currentIndex ? proyectos[index].color : 'rgba(255, 255, 255, 0.1)'
              }}
              disabled={isTransitioning}
              aria-label={`Ver ${proyectos[index].nombre}`}
            />
          ))}
        </div>

        {/* Contador */}
        <div className="carousel-counter">
          <span className="current-number">{currentIndex + 1}</span>
          <span className="separator">/</span>
          <span className="total-number">{proyectos.length}</span>
        </div>
      </div>

      {/* Miniaturas de Proyectos */}
      <div className="proyectos-thumbnails">
        {proyectos.map((proyecto, index) => (
          <div
            key={proyecto.id}
            className={`thumbnail-container ${index === currentIndex ? 'active' : ''}`}
            onMouseEnter={() => setHoveredCard(proyecto.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <button
              className="thumbnail-card"
              onClick={() => goToSlide(index)}
              disabled={isTransitioning}
              style={{ 
                '--proyecto-color': proyecto.color,
                transform: hoveredCard === proyecto.id ? 'translateY(-10px)' : 'translateY(0)'
              }}
            >
              <div className="thumbnail-image">
                <img 
                  src={proyecto.imagen} 
                  alt={proyecto.nombre}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="thumbnail-fallback" style="color: ${proyecto.color};">
                        ${proyecto.icono}
                      </div>
                    `;
                  }}
                />
                <div className="thumbnail-overlay" style={{ backgroundColor: `${proyecto.color}40` }}></div>
              </div>
              <div className="thumbnail-content">
                <h4 className="thumbnail-title">{proyecto.nombre}</h4>
                <div className="thumbnail-tech">
                  {proyecto.tecnologias.slice(0, 2).map((tech, i) => (
                    <span key={i} className="tech-dot" style={{ backgroundColor: proyecto.color }}></span>
                  ))}
                </div>
              </div>
              <div className="thumbnail-badge" style={{ backgroundColor: proyecto.color }}>
                {proyecto.icono}
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Categorías de Proyectos */}
      <div className="categorias-section">
        <h3 className="section-title">
          <FaProjectDiagram className="section-icon" />
          Categorías de Proyectos
        </h3>
        <div className="categorias-grid">
          <div className="categoria-card">
            <div className="categoria-icon" style={{ backgroundColor: '#4CAF50' }}>
              <FaDatabase />
            </div>
            <h4>Sistemas Web</h4>
            <p>Plataformas empresariales y de gestión</p>
            <span className="categoria-count">3 proyectos</span>
          </div>
          <div className="categoria-card">
            <div className="categoria-icon" style={{ backgroundColor: '#2196F3' }}>
              <FaGamepad />
            </div>
            <h4>Videojuegos</h4>
            <p>Juegos interactivos y experiencias</p>
            <span className="categoria-count">1 proyecto</span>
          </div>
          <div className="categoria-card">
            <div className="categoria-icon" style={{ backgroundColor: '#E91E63' }}>
              <FaImages />
            </div>
            <h4>Aplicaciones Interactivas</h4>
            <p>Experiencias visuales y educativas</p>
            <span className="categoria-count">2 proyectos</span>
          </div>
          <div className="categoria-card">
            <div className="categoria-icon" style={{ backgroundColor: '#FF5722' }}>
              <FaRobot />
            </div>
            <h4>Herramientas de Desarrollo</h4>
            <p>Utilidades para programadores</p>
            <span className="categoria-count">2 proyectos</span>
          </div>
        </div>
      </div>

      {/* Tecnologías Utilizadas */}
      <div className="tecnologias-section">
        <h3 className="section-title">
          <FaCode className="section-icon" />
          Tecnologías Implementadas
        </h3>
        <div className="tecnologias-cloud">
          {['React', 'Node.js', 'Express', 'MongoDB', 'PHP', 'MySQL', 'JavaScript', 'Java', 'Spring Boot', 'Three.js', 'D3.js', 'Canvas API'].map((tech, index) => (
            <span 
              key={index} 
              className="tecnologia-tag"
              style={{ 
                '--delay': `${index * 0.1}s`,
                '--hue': index * 30
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="cta-section">
        <div className="cta-content">
          <FaRocket className="cta-icon" />
          <h3>¿Interesado en más proyectos?</h3>
          <p>Explora mi repositorio de GitHub para ver todos mis trabajos y contribuciones.</p>
          <a 
            href="https://github.com/LewisGarces" 
            target="_blank" 
            rel="noopener noreferrer"
            className="cta-button"
          >
            <FaGithub />
            <span>Ver Todos los Proyectos</span>
            <FaExternalLinkAlt />
          </a>
        </div>
        <div className="cta-decoration">
          <div className="decoration-circle"></div>
          <div className="decoration-circle"></div>
          <div className="decoration-circle"></div>
        </div>
      </div>

      {/* Modal de Demostración */}
      {showDemoModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="demo-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <FaDesktop style={{ color: currentProyecto.color }} />
                {currentProyecto.nombre} - Demostración
              </h3>
              <div className="modal-actions">
                <button 
                  className="modal-btn fullscreen-btn"
                  onClick={() => setFullscreenImage(!fullscreenImage)}
                  aria-label={fullscreenImage ? "Salir de pantalla completa" : "Pantalla completa"}
                >
                  <FaExpand />
                </button>
                <button 
                  className="modal-btn close-btn"
                  onClick={closeModal}
                  aria-label="Cerrar modal"
                >
                  <FaTimes />
                </button>
              </div>
            </div>
            <div className={`modal-content ${fullscreenImage ? 'fullscreen' : ''}`}>
              <div className="demo-image-container">
                <img 
                  src={currentProyecto.imagen} 
                  alt={`Demostración ${currentProyecto.nombre}`}
                  className="demo-image"
                  onClick={() => setFullscreenImage(!fullscreenImage)}
                />
                <div className="image-controls">
                  <button 
                    className="control-btn zoom-in"
                    onClick={() => {
                      const img = document.querySelector('.demo-image');
                      img.style.transform = `scale(${img.style.transform ? parseFloat(img.style.transform.replace('scale(', '')) + 0.1 : 1.1})`;
                    }}
                  >
                    +
                  </button>
                  <button 
                    className="control-btn zoom-out"
                    onClick={() => {
                      const img = document.querySelector('.demo-image');
                      const currentScale = img.style.transform ? parseFloat(img.style.transform.replace('scale(', '')) : 1;
                      if (currentScale > 0.5) {
                        img.style.transform = `scale(${currentScale - 0.1})`;
                      }
                    }}
                  >
                    -
                  </button>
                  <button 
                    className="control-btn reset-zoom"
                    onClick={() => {
                      document.querySelector('.demo-image').style.transform = 'scale(1)';
                    }}
                  >
                    ⟳
                  </button>
                </div>
              </div>
              <div className="demo-info">
                <div className="demo-description">
                  <h4>
                    <FaInfoCircle style={{ color: currentProyecto.color }} />
                    Sobre esta demostración
                  </h4>
                  <p>{currentProyecto.descripcion}</p>
                </div>
                <div className="demo-links">
                  <a 
                    href={currentProyecto.enlace} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="demo-link"
                    style={{ backgroundColor: currentProyecto.color }}
                  >
                    <FaGithub />
                    <span>Ver código en GitHub</span>
                  </a>
                  {currentProyecto.demoUrl && currentProyecto.demoUrl !== '#' && (
                    <a 
                      href={currentProyecto.demoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="demo-link live-link"
                    >
                      <FaRocket />
                      <span>Ver demo en vivo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Detalles */}
      {showDetailsModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                <FaList style={{ color: currentProyecto.color }} />
                {currentProyecto.nombre} - Detalles Técnicos
              </h3>
              <button 
                className="modal-btn close-btn"
                onClick={closeModal}
                aria-label="Cerrar modal"
              >
                <FaTimes />
              </button>
            </div>
            <div className="modal-content details-content">
              <div className="details-section">
                <h4 className="details-title" style={{ color: currentProyecto.color }}>
                  <FaCode />
                  Características Completas
                </h4>
                <div className="details-list">
                  {currentProyecto.caracteristicas.map((feature, index) => (
                    <div key={index} className="detail-item">
                      <div className="detail-icon" style={{ backgroundColor: currentProyecto.color }}>
                        <FaCheck />
                      </div>
                      <span className="detail-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="details-section">
                <h4 className="details-title" style={{ color: currentProyecto.color }}>
                  <FaStar />
                  Detalles de Implementación
                </h4>
                <div className="details-grid">
                  {currentProyecto.detalles.map((detail, index) => (
                    <div key={index} className="detail-card" style={{ borderColor: `${currentProyecto.color}40` }}>
                      <span className="detail-number" style={{ backgroundColor: currentProyecto.color }}>
                        {index + 1}
                      </span>
                      <p className="detail-description">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="details-section">
                <h4 className="details-title" style={{ color: currentProyecto.color }}>
                  <FaCog />
                  Stack Tecnológico
                </h4>
                <div className="tech-stack">
                  {currentProyecto.tecnologias.map((tech, index) => (
                    <span 
                      key={index} 
                      className="stack-item"
                      style={{ 
                        backgroundColor: `${currentProyecto.color}20`,
                        color: currentProyecto.color
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="modal-actions-bottom">
                <a 
                  href={currentProyecto.enlace} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="details-link"
                  style={{ backgroundColor: currentProyecto.color }}
                >
                  <FaGithub />
                  <span>Ver proyecto completo en GitHub</span>
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Proyectos;