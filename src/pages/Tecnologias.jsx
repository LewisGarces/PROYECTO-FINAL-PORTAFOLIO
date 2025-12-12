import React, { useState, useEffect } from 'react';
import '../assent/styles/Tecnologias.css';
import { 
  FaGitAlt, 
  FaGithub, 
  FaServer, 
  FaCode,
  FaTerminal,
  FaCloud,
  FaTools,
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaDesktop,
  FaDatabase
} from 'react-icons/fa';

// Importar las imágenes
import gitLogo from '../assent/img/imagen10.png';
import githubLogo from '../assent/img/imagen11.png';
import xamppLogo from '../assent/img/imagen12.png';
import vscodeLogo from '../assent/img/imagen13.png';
import laragonLogo from '../assent/img/imagen14.png';

const Tecnologias = () => {
  // Datos de las tecnologías y herramientas
  const tecnologias = [
    {
      id: 1,
      nombre: "Git",
      logo: gitLogo,
      descripcion: "Sistema de control de versiones distribuido para el seguimiento de cambios en el código fuente durante el desarrollo de software.",
      categoria: "Control de Versiones",
      nivel: "Avanzado",
      color: "#F1502F",
      caracteristicas: [
        "Control de versiones distribuido",
        "Branching y merging",
        "Staging area",
        "Historial completo de cambios",
        "Trabajo colaborativo"
      ]
    },
    {
      id: 2,
      nombre: "GitHub",
      logo: githubLogo,
      descripcion: "Plataforma de desarrollo colaborativo para alojar proyectos utilizando el sistema de control de versiones Git.",
      categoria: "Colaboración",
      nivel: "Avanzado",
      color: "#181717",
      caracteristicas: [
        "Repositorios públicos y privados",
        "Pull requests y code review",
        "GitHub Actions (CI/CD)",
        "GitHub Pages",
        "Proyectos y issues"
      ]
    },
    {
      id: 3,
      nombre: "XAMPP",
      logo: xamppLogo,
      descripcion: "Paquete de software libre que consiste principalmente en el sistema de gestión de bases de datos MySQL, el servidor web Apache y los intérpretes para lenguajes de script PHP y Perl.",
      categoria: "Entorno Local",
      nivel: "Avanzado",
      color: "#FB7A24",
      caracteristicas: [
        "Servidor Apache",
        "MySQL/MariaDB",
        "PHP y Perl",
        "phpMyAdmin",
        "Entorno de desarrollo local"
      ]
    },
    {
      id: 4,
      nombre: "Visual Studio Code",
      logo: vscodeLogo,
      descripcion: "Editor de código fuente desarrollado por Microsoft para Windows, Linux y macOS con soporte para depuración, control de Git integrado, resaltado de sintaxis y extensiones.",
      categoria: "IDE/Editor",
      nivel: "Avanzado",
      color: "#007ACC",
      caracteristicas: [
        "IntelliSense",
        "Depuración integrada",
        "Control Git incorporado",
        "Extensiones marketplace",
        "Terminal integrada"
      ]
    },
    {
      id: 5,
      nombre: "Laragon",
      logo: laragonLogo,
      descripcion: "Entorno de desarrollo web portátil, aislado y rápido para Windows con PHP, Node.js, Python, Java, Go, Ruby, MySQL, PostgreSQL, MongoDB, Redis, Apache, Nginx, y más.",
      categoria: "Entorno Local",
      nivel: "Intermedio",
      color: "#4DC0FF",
      caracteristicas: [
        "Portable y ligero",
        "Múltiples versiones PHP",
        "Node.js y Python integrados",
        "Base de datos MySQL/PostgreSQL",
        "Virtual hosting automático"
      ]
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Navegación con transiciones
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % tecnologias.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + tecnologias.length) % tecnologias.length);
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

  const currentTech = tecnologias[currentIndex];

  return (
    <div className="tecnologias-container">
      {/* Encabezado - Mismo estilo elegante */}
      <div className="tecnologias-header">
        <div className="tecnologias-title-section">
          <FaTools className="tecnologias-main-icon" />
          <h1 className="tecnologias-title">Tecnologías y Herramientas</h1>
        </div>
        <p className="tecnologias-subtitle">
          Herramientas y plataformas que utilizo para el desarrollo, control y despliegue de software
        </p>
      </div>

      {/* Carrusel Principal */}
      <div className="carousel-wrapper">
        <button 
          className="carousel-nav-btn prev-btn"
          onClick={prevSlide}
          disabled={isTransitioning}
          aria-label="Tecnología anterior"
        >
          <FaArrowLeft />
        </button>

        <div className="carousel-slide">
          <div className={`tech-card ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Logo */}
            <div className="tech-logo-container" style={{ backgroundColor: `${currentTech.color}20` }}>
              <div className="tech-logo-wrapper">
                <img 
                  src={currentTech.logo} 
                  alt={`Logo ${currentTech.nombre}`}
                  className="tech-logo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="logo-fallback" style="color: ${currentTech.color}">
                        ${currentTech.nombre.substring(0, 2)}
                      </div>
                    `;
                  }}
                />
              </div>
            </div>

            {/* Contenido */}
            <div className="tech-content">
              <div className="tech-header-content">
                <h2 className="tech-name">{currentTech.nombre}</h2>
                <div className="tech-info">
                  <span 
                    className="tech-category-badge"
                    style={{ backgroundColor: currentTech.color }}
                  >
                    {currentTech.categoria}
                  </span>
                  <span className="tech-level">
                    Nivel: <strong>{currentTech.nivel}</strong>
                  </span>
                </div>
              </div>

              <p className="tech-description">{currentTech.descripcion}</p>

              {/* Características */}
              <div className="tech-features">
                <h4 className="features-title">
                  <FaCheckCircle className="features-icon" style={{ color: currentTech.color }} />
                  Características principales:
                </h4>
                <div className="features-list">
                  {currentTech.caracteristicas.map((caracteristica, index) => (
                    <div key={index} className="feature-item">
                      <div className="feature-dot" style={{ backgroundColor: currentTech.color }}></div>
                      <span>{caracteristica}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Uso típico */}
              <div className="tech-usage">
                <div className="usage-icon">
                  {currentTech.categoria === "Control de Versiones" && <FaGitAlt />}
                  {currentTech.categoria === "Colaboración" && <FaGithub />}
                  {currentTech.categoria === "Entorno Local" && <FaServer />}
                  {currentTech.categoria === "IDE/Editor" && <FaCode />}
                </div>
                <div className="usage-text">
                  <strong>Uso:</strong> {currentTech.categoria}
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          className="carousel-nav-btn next-btn"
          onClick={nextSlide}
          disabled={isTransitioning}
          aria-label="Siguiente tecnología"
        >
          <FaArrowRight />
        </button>

        {/* Indicadores */}
        <div className="carousel-indicators">
          {tecnologias.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
              onClick={() => goToSlide(index)}
              style={{ backgroundColor: index === currentIndex ? currentTech.color : 'rgba(255, 255, 255, 0.3)' }}
              disabled={isTransitioning}
              aria-label={`Ver ${tecnologias[index].nombre}`}
            />
          ))}
        </div>

        {/* Contador */}
        <div className="carousel-counter">
          <span className="current-number">{currentIndex + 1}</span>
          <span className="separator">/</span>
          <span className="total-number">{tecnologias.length}</span>
        </div>
      </div>

      {/* Miniaturas */}
      <div className="tech-thumbnails">
        {tecnologias.map((tech, index) => (
          <button
            key={tech.id}
            className={`thumbnail ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            style={{ 
              borderColor: index === currentIndex ? tech.color : 'transparent',
              backgroundColor: index === currentIndex ? `${tech.color}20` : 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <div className="thumbnail-logo">
              <img 
                src={tech.logo} 
                alt={tech.nombre}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="thumbnail-fallback" style="color: ${tech.color}">
                      ${tech.nombre.substring(0, 2)}
                    </div>
                  `;
                }}
              />
            </div>
            <span className="thumbnail-name">{tech.nombre}</span>
          </button>
        ))}
      </div>

      {/* Categorías */}
      <div className="categorias-section">
        <h3 className="section-title">
          <FaTools className="section-icon" />
          Por Categoría
        </h3>
        <div className="categorias-grid">
          <div className="categoria-card">
            <FaGitAlt className="categoria-icon" />
            <h4>Control de Versiones</h4>
            <p>Git, GitHub</p>
          </div>
          <div className="categoria-card">
            <FaCode className="categoria-icon" />
            <h4>IDEs y Editores</h4>
            <p>VS Code</p>
          </div>
          <div className="categoria-card">
            <FaServer className="categoria-icon" />
            <h4>Entornos Locales</h4>
            <p>XAMPP, Laragon</p>
          </div>
          <div className="categoria-card">
            <FaCloud className="categoria-icon" />
            <h4>Plataformas</h4>
            <p>GitHub</p>
          </div>
        </div>
      </div>

      {/* Flujo de trabajo */}
      <div className="workflow-section">
        <h3 className="section-title">
          <FaTerminal className="section-icon" />
          Flujo de Trabajo Integrado
        </h3>
        <div className="workflow-steps">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <h4>Desarrollo</h4>
            <p>Visual Studio Code para codificación</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">2</div>
            <h4>Control de Versiones</h4>
            <p>Git para seguimiento de cambios</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">3</div>
            <h4>Colaboración</h4>
            <p>GitHub para trabajo en equipo</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">4</div>
            <h4>Testing Local</h4>
            <p>XAMPP/Laragon para pruebas locales</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tecnologias;