import React, { useState } from 'react';
import '../assent/styles/Frameworks.css';
import { 
  FaCode, 
  FaArrowLeft, 
  FaArrowRight, 
  FaCheckCircle,
  FaMobile,
  FaServer,
  FaPaintBrush,
  FaDatabase,
  FaTools,
  FaBolt
} from 'react-icons/fa';
import reactLogo from '../assent/img/imagen23.png';
import vueLogo from '../assent/img/imagen24.png';
import nodeLogo from '../assent/img/imagen25.png';
import expressLogo from '../assent/img/imagen26.png';
import bootstrapLogo from '../assent/img/imagen27.png';
import fetchLogo from '../assent/img/imagen28.png';
import reactNativeLogo from '../assent/img/imagen29.png';
import webpackLogo from '../assent/img/imagen30.png';
import expoLogo from '../assent/img/imagen31.png';
import mongooseLogo from '../assent/img/imagen32.png';
import sequelizeLogo from '../assent/img/imagen33.png';
import postmanLogo from '../assent/img/imagen34.png';

const Frameworks = () => {
  const frameworks = [
    {
      id: 1,
      nombre: "React.js",
      logo: reactLogo,
      descripcion: "Librería JavaScript para construir interfaces de usuario interactivas. Dominio en componentes funcionales, hooks, Context API y React Router.",
      tipo: "Frontend",
      nivel: "Avanzado",
      color: "#61DAFB",
      caracteristicas: [
        "Componentes funcionales y hooks",
        "Context API y Redux",
        "React Router v6",
        "Optimización de rendimiento"
      ]
    },
    {
      id: 2,
      nombre: "Vue.js",
      logo: vueLogo,
      descripcion: "Framework progresivo para construir interfaces de usuario. Experiencia en Vue 3 Composition API, Vuex, Vue Router y Single File Components.",
      tipo: "Frontend",
      nivel: "Básico",
      color: "#42B883",
      caracteristicas: [
        "Vue 3 Composition API",
        "Vuex para gestión de estado",
        "Vue Router",
        "Directivas personalizadas"
      ]
    },
    {
      id: 3,
      nombre: "Node.js",
      logo: nodeLogo,
      descripcion: "Entorno de ejecución JavaScript del lado del servidor. Experiencia en APIs REST, streams, eventos y desarrollo de aplicaciones escalables.",
      tipo: "Backend",
      nivel: "Intermedio",
      color: "#339933",
      caracteristicas: [
        "APIs REST y GraphQL",
        "Sistema de módulos",
        "Event Loop y async/await",
        "NPM y gestión de paquetes"
      ]
    },
    {
      id: 4,
      nombre: "Express.js",
      logo: expressLogo,
      descripcion: "Framework web minimalista para Node.js. Dominio en middlewares, routing, autenticación JWT y arquitectura MVC.",
      tipo: "Backend",
      nivel: "Básico",
      color: "#000000",
      caracteristicas: [
        "Middleware personalizados",
        "RESTful APIs",
        "Autenticación JWT",
        "Validación de datos"
      ]
    },
    {
      id: 5,
      nombre: "Bootstrap",
      logo: bootstrapLogo,
      descripcion: "Framework CSS para desarrollo rápido y responsive. Experiencia en grid system, componentes reutilizables y personalización con SASS.",
      tipo: "Frontend CSS",
      nivel: "Avanzado",
      color: "#7952B3",
      caracteristicas: [
        "Grid system responsive",
        "Componentes predefinidos",
        "Utilidades de espaciado",
        "Personalización con SASS"
      ]
    },
    {
      id: 6,
      nombre: "Fetch API",
      logo: fetchLogo,
      descripcion: "API nativa de JavaScript para realizar peticiones HTTP. Dominio en promesas, manejo de errores, headers y diferentes formatos de datos.",
      tipo: "API Client",
      nivel: "Avanzado",
      color: "#FF6B35",
      caracteristicas: [
        "Peticiones HTTP/HTTPS",
        "Manejo de promesas",
        "Headers personalizados",
        "FormData y Blobs"
      ]
    },
    {
      id: 7,
      nombre: "React Native",
      logo: reactNativeLogo,
      descripcion: "Framework para desarrollar aplicaciones móviles nativas usando React. Experiencia en iOS y Android, componentes nativos y APIs del dispositivo.",
      tipo: "Mobile",
      nivel: "Intermedio",
      color: "#61DAFB",
      caracteristicas: [
        "Desarrollo iOS y Android",
        "Componentes nativos",
        "APIs del dispositivo",
        "Navigation y gestures"
      ]
    },
    {
      id: 8,
      nombre: "Webpack",
      logo: webpackLogo,
      descripcion: "Empaquetador de módulos para aplicaciones JavaScript. Configuración de loaders, plugins, optimización de bundles y code splitting.",
      tipo: "Build Tool",
      nivel: "Intermedio",
      color: "#8DD6F9",
      caracteristicas: [
        "Configuración personalizada",
        "Loaders y plugins",
        "Code splitting",
        "Optimización de bundles"
      ]
    },
    {
      id: 9,
      nombre: "Expo",
      logo: expoLogo,
      descripcion: "Framework y plataforma para aplicaciones React Native universales. Experiencia en desarrollo rápido, testing y deployment a stores.",
      tipo: "Mobile Framework",
      nivel: "Intermedio",
      color: "#000020",
      caracteristicas: [
        "Desarrollo rápido",
        "Testing en dispositivos",
        "Deployment automático",
        "SDK de Expo"
      ]
    },
    {
      id: 10,
      nombre: "Mongoose",
      logo: mongooseLogo,
      descripcion: "ODM (Object Data Modeling) para MongoDB y Node.js. Dominio en schemas, modelos, validaciones, middleware y queries avanzados.",
      tipo: "ODM / MongoDB",
      nivel: "Intermedio",
      color: "#880000",
      caracteristicas: [
        "Schemas y modelos",
        "Validaciones",
        "Middleware (hooks)",
        "Queries avanzados"
      ]
    },
    {
      id: 11,
      nombre: "Sequelize",
      logo: sequelizeLogo,
      descripcion: "ORM (Object-Relational Mapping) para Node.js con soporte para múltiples bases de datos SQL. Experiencia en migraciones, asociaciones y transacciones.",
      tipo: "ORM / SQL",
      nivel: "Intermedio",
      color: "#52B0E7",
      caracteristicas: [
        "Modelos y migraciones",
        "Asociaciones (relaciones)",
        "Transacciones",
        "Raw queries"
      ]
    },
    {
      id: 12,
      nombre: "Postman",
      logo: postmanLogo,
      descripcion: "Plataforma para desarrollo y testing de APIs. Dominio en collections, environments, automated testing y documentación de APIs.",
      tipo: "API Testing",
      nivel: "Intermedio",
      color: "#FF6C37",
      caracteristicas: [
        "Testing de APIs REST",
        "Collections y environments",
        "Automated testing",
        "Documentación"
      ]
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Navegación
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % frameworks.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + frameworks.length) % frameworks.length);
      setIsTransitioning(false);
    }, 300);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, 300);
  };

  const currentFramework = frameworks[currentIndex];

  // Función para obtener el ícono según el tipo
  const getTipoIcono = (tipo) => {
    switch(tipo) {
      case 'Frontend': return <FaCode />;
      case 'Backend': return <FaServer />;
      case 'Mobile': return <FaMobile />;
      case 'Frontend CSS': return <FaPaintBrush />;
      case 'API Client': return <FaBolt />;
      case 'Build Tool': return <FaTools />;
      case 'Mobile Framework': return <FaMobile />;
      case 'ODM / MongoDB': return <FaDatabase />;
      case 'ORM / SQL': return <FaDatabase />;
      case 'API Testing': return <FaTools />;
      default: return <FaCode />;
    }
  };

  return (
    <div className="frameworks-container">
      {/* Encabezado */}
      <div className="frameworks-header">
        <div className="frameworks-title-section">
          <FaCode className="frameworks-main-icon" />
          <h1 className="frameworks-title">Frameworks & Librerías</h1>
        </div>
        <p className="frameworks-subtitle">
          Herramientas y tecnologías que domino para desarrollo web y móvil
        </p>
      </div>

      {/* Carrusel Principal */}
      <div className="carousel-wrapper">
        <button 
          className="carousel-nav-btn prev-btn"
          onClick={prevSlide}
          disabled={isTransitioning}
          aria-label="Framework anterior"
        >
          <FaArrowLeft />
        </button>

        <div className="carousel-slide">
          <div className={`framework-card ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Logo */}
            <div className="framework-logo-container">
              <div className="framework-logo-wrapper">
                <img 
                  src={currentFramework.logo} 
                  alt={`Logo ${currentFramework.nombre}`}
                  className="framework-logo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="logo-fallback" style="color: ${currentFramework.color};">
                        ${currentFramework.nombre.substring(0, 2)}
                      </div>
                    `;
                  }}
                />
              </div>
            </div>

            {/* Contenido */}
            <div className="framework-content">
              <div className="framework-header-content">
                <h2 className="framework-name">{currentFramework.nombre}</h2>
                <div className="framework-info">
                  <span 
                    className="framework-category-badge"
                    style={{ backgroundColor: currentFramework.color }}
                  >
                    <span className="category-icon">
                      {getTipoIcono(currentFramework.tipo)}
                    </span>
                    {currentFramework.tipo}
                  </span>
                  <span className="framework-level-badge" style={{ borderColor: currentFramework.color }}>
                    {currentFramework.nivel}
                  </span>
                </div>
              </div>

              <p className="framework-description">{currentFramework.descripcion}</p>

              {/* Características */}
              <div className="framework-features">
                <div className="features-title">
                  <FaCheckCircle className="features-icon" style={{ color: currentFramework.color }} />
                  <span>Habilidades específicas</span>
                </div>
                <div className="features-list">
                  {currentFramework.caracteristicas.map((caracteristica, index) => (
                    <div key={index} className="feature-item">
                      <div 
                        className="feature-dot" 
                        style={{ backgroundColor: currentFramework.color }}
                      />
                      <span>{caracteristica}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experiencia */}
              <div className="framework-experience">
                <div className="experience-header">
                  <span className="experience-label">Nivel de dominio:</span>
                  <span className="experience-level" style={{ color: currentFramework.color }}>
                    {currentFramework.nivel}
                  </span>
                </div>
                <div className="experience-bar">
                  <div 
                    className="experience-fill"
                    style={{ 
                      width: currentFramework.nivel === 'Avanzado' ? '100%' : '70%',
                      backgroundColor: currentFramework.color 
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          className="carousel-nav-btn next-btn"
          onClick={nextSlide}
          disabled={isTransitioning}
          aria-label="Siguiente framework"
        >
          <FaArrowRight />
        </button>

        {/* Indicadores */}
        <div className="carousel-indicators">
          {frameworks.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
              onClick={() => goToSlide(index)}
              style={{ 
                backgroundColor: index === currentIndex ? frameworks[index].color : 'rgba(255, 255, 255, 0.3)',
                borderColor: index === currentIndex ? frameworks[index].color : 'rgba(255, 255, 255, 0.1)'
              }}
              disabled={isTransitioning}
              aria-label={`Ver ${frameworks[index].nombre}`}
            />
          ))}
        </div>

        {/* Contador */}
        <div className="carousel-counter">
          <span className="current-number">{currentIndex + 1}</span>
          <span className="separator">/</span>
          <span className="total-number">{frameworks.length}</span>
        </div>
      </div>

      {/* Miniaturas */}
      <div className="frameworks-thumbnails">
        {frameworks.map((framework, index) => (
          <button
            key={framework.id}
            className={`thumbnail ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            style={{ 
              borderColor: index === currentIndex ? framework.color : 'transparent',
              color: index === currentIndex ? '#ffffff' : 'rgba(255, 255, 255, 0.8)'
            }}
          >
            <div className="thumbnail-logo">
              <img 
                src={framework.logo} 
                alt={framework.nombre}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="thumbnail-fallback" style="color: ${framework.color};">
                      ${framework.nombre.substring(0, 2)}
                    </div>
                  `;
                }}
              />
            </div>
            <span className="thumbnail-name">{framework.nombre}</span>
          </button>
        ))}
      </div>

      {/* Categorías */}
      <div className="categorias-section">
        <h3 className="section-title">
          <FaCode className="section-icon" />
          Tipos de Frameworks & Librerías
        </h3>
        <div className="categorias-grid">
          <div className="categoria-card">
            <FaCode className="categoria-icon" />
            <h4>Frontend</h4>
            <p>Frameworks y librerías para interfaces de usuario web</p>
          </div>
          <div className="categoria-card">
            <FaServer className="categoria-icon" />
            <h4>Backend</h4>
            <p>Herramientas para desarrollo del lado del servidor</p>
          </div>
          <div className="categoria-card">
            <FaMobile className="categoria-icon" />
            <h4>Mobile</h4>
            <p>Frameworks para desarrollo de aplicaciones móviles</p>
          </div>
          <div className="categoria-card">
            <FaTools className="categoria-icon" />
            <h4>Herramientas</h4>
            <p>Build tools, testing y herramientas de desarrollo</p>
          </div>
        </div>
      </div>

      {/* Flujo de Trabajo */}
      <div className="workflow-section">
        <h3 className="section-title">
          <FaBolt className="section-icon" />
          Stack Tecnológico Completo
        </h3>
        <div className="workflow-steps">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <h4>Frontend</h4>
            <p>React.js, Vue.js, Bootstrap</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">2</div>
            <h4>Backend</h4>
            <p>Node.js, Express.js</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">3</div>
            <h4>Bases de Datos</h4>
            <p>Mongoose, Sequelize</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">4</div>
            <h4>Mobile</h4>
            <p>React Native, Expo</p>
          </div>
        </div>
      </div>

      {/* Información Adicional */}
      <div className="info-section">
        <h3 className="section-title">
          <FaTools className="section-icon" />
          Herramientas de Desarrollo
        </h3>
        <div className="info-grid">
          <div className="info-card">
            <h4>Build & Deployment</h4>
            <ul>
              <li>Webpack - Empaquetador de módulos</li>
              <li>Git - Control de versiones</li>
              <li>Docker - Contenedorización</li>
              <li>CI/CD - Integración continua</li>
            </ul>
          </div>
          <div className="info-card">
            <h4>Testing & Debugging</h4>
            <ul>
              <li>Postman - Testing de APIs</li>
              <li>Jest - Testing de JavaScript</li>
              <li>Chrome DevTools - Debugging</li>
              <li>React DevTools - Debug React</li>
            </ul>
          </div>
          <div className="info-card">
            <h4>APIs & Comunicación</h4>
            <ul>
              <li>Fetch API - Peticiones HTTP</li>
              <li>Axios - Cliente HTTP</li>
              <li>WebSocket - Comunicación real-time</li>
              <li>REST/GraphQL - Arquitecturas API</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Frameworks;