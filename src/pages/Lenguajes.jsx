import React, { useState, useEffect } from 'react';
import '../assent/styles/Lenguajes.css';
import { FaCode, FaArrowLeft, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

// Importar las imágenes
import jsLogo from '../assent/img/imagen4.png';
import phpLogo from '../assent/img/imagen5.png';
import pythonLogo from '../assent/img/imagen6.png';
import rubyLogo from '../assent/img/imagen7.png';
import htmlLogo from '../assent/img/imagen8.png';
import cssLogo from '../assent/img/imagen9.png';

const Lenguajes = () => {
  // Datos de los lenguajes de programación
  const lenguajes = [
    {
      id: 1,
      nombre: "JavaScript",
      logo: jsLogo,
      descripcion: "Lenguaje de programación interpretado, orientado a objetos, utilizado principalmente en desarrollo web frontend y backend con Node.js",
      tipo: "Interpretado",
      nivel: "Avanzado",
      color: "#F7DF1E",
      anio: 1995,
      uso: "Frontend, Backend, Mobile"
    },
    {
      id: 2,
      nombre: "PHP",
      logo: phpLogo,
      descripcion: "Lenguaje de scripting de propósito general especialmente adecuado para desarrollo web y que puede ser incrustado en HTML",
      tipo: "Interpretado",
      nivel: "Avanzado",
      color: "#777BB4",
      anio: 1995,
      uso: "Backend, Web"
    },
    {
      id: 3,
      nombre: "Python",
      logo: pythonLogo,
      descripcion: "Lenguaje de programación interpretado de alto nivel y propósito general que enfatiza la legibilidad del código",
      tipo: "Interpretado",
      nivel: "Intermedio",
      color: "#3776AB",
      anio: 1991,
      uso: "Web, Data Science, IA"
    },
    {
      id: 4,
      nombre: "Ruby",
      logo: rubyLogo,
      descripcion: "Lenguaje de programación dinámico y de código abierto con un enfoque en la simplicidad y productividad",
      tipo: "Interpretado",
      nivel: "Básico",
      color: "#CC342D",
      anio: 1995,
      uso: "Web, Scripting"
    },
    {
      id: 5,
      nombre: "HTML",
      logo: htmlLogo,
      descripcion: "Lenguaje de marcado utilizado para crear y estructurar secciones, párrafos y enlaces en páginas web",
      tipo: "Marcado",
      nivel: "Avanzado",
      color: "#E34F26",
      anio: 1993,
      uso: "Frontend, Web"
    },
    {
      id: 6,
      nombre: "CSS",
      logo: cssLogo,
      descripcion: "Lenguaje de hojas de estilo utilizado para describir la presentación de documentos escritos en HTML",
      tipo: "Estilos",
      nivel: "Avanzado",
      color: "#1572B6",
      anio: 1996,
      uso: "Frontend, Web"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Navegación con transiciones
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % lenguajes.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + lenguajes.length) % lenguajes.length);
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

  const currentLenguaje = lenguajes[currentIndex];

  return (
    <div className="lenguajes-container">
      {/* Encabezado - Mismo estilo que PerfilProfesional */}
      <div className="lenguajes-header">
        <div className="lenguajes-title-section">
          <FaCode className="lenguajes-main-icon" />
          <h1 className="lenguajes-title">Lenguajes de Programación</h1>
        </div>
        <p className="lenguajes-subtitle">
          Tecnologías y lenguajes que domino para el desarrollo de software
        </p>
      </div>

      {/* Carrusel Principal */}
      <div className="carousel-wrapper">
        <button 
          className="carousel-nav-btn prev-btn"
          onClick={prevSlide}
          disabled={isTransitioning}
          aria-label="Lenguaje anterior"
        >
          <FaArrowLeft />
        </button>

        <div className="carousel-slide">
          <div className={`lenguaje-card ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Logo */}
            <div className="lenguaje-logo-container" style={{ backgroundColor: `${currentLenguaje.color}20` }}>
              <div className="lenguaje-logo-wrapper">
                <img 
                  src={currentLenguaje.logo} 
                  alt={`Logo ${currentLenguaje.nombre}`}
                  className="lenguaje-logo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="logo-fallback" style="color: ${currentLenguaje.color}">
                        ${currentLenguaje.nombre.substring(0, 2)}
                      </div>
                    `;
                  }}
                />
              </div>
            </div>

            {/* Contenido */}
            <div className="lenguaje-content">
              <div className="lenguaje-header-content">
                <h2 className="lenguaje-name">{currentLenguaje.nombre}</h2>
                <div className="lenguaje-info">
                  <span 
                    className="lenguaje-type-badge"
                    style={{ backgroundColor: currentLenguaje.color }}
                  >
                    {currentLenguaje.tipo}
                  </span>
                  <span className="lenguaje-year">
                    Desde {currentLenguaje.anio}
                  </span>
                </div>
              </div>

              <p className="lenguaje-description">{currentLenguaje.descripcion}</p>

              {/* Nivel */}
              <div className="lenguaje-level">
                <div className="level-label">Nivel de dominio:</div>
                <div className="level-bar">
                  <div 
                    className="level-fill"
                    style={{ 
                      width: currentLenguaje.nivel === 'Avanzado' ? '100%' : 
                             currentLenguaje.nivel === 'Intermedio' ? '70%' : '40%',
                      backgroundColor: currentLenguaje.color 
                    }}
                  ></div>
                </div>
                <div className="level-text">{currentLenguaje.nivel}</div>
              </div>

              {/* Uso principal */}
              <div className="lenguaje-usage">
                <strong>Uso principal:</strong> {currentLenguaje.uso}
              </div>

              {/* Características */}
              <div className="lenguaje-features">
                <div className="feature">
                  <FaCheckCircle className="feature-icon" style={{ color: currentLenguaje.color }} />
                  <span>Sintaxis clara</span>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" style={{ color: currentLenguaje.color }} />
                  <span>Amplia comunidad</span>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" style={{ color: currentLenguaje.color }} />
                  <span>Documentación extensa</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          className="carousel-nav-btn next-btn"
          onClick={nextSlide}
          disabled={isTransitioning}
          aria-label="Siguiente lenguaje"
        >
          <FaArrowRight />
        </button>

        {/* Indicadores */}
        <div className="carousel-indicators">
          {lenguajes.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
              onClick={() => goToSlide(index)}
              style={{ backgroundColor: index === currentIndex ? currentLenguaje.color : 'rgba(255, 255, 255, 0.3)' }}
              disabled={isTransitioning}
              aria-label={`Ver ${lenguajes[index].nombre}`}
            />
          ))}
        </div>

        {/* Contador */}
        <div className="carousel-counter">
          <span className="current-number">{currentIndex + 1}</span>
          <span className="separator">/</span>
          <span className="total-number">{lenguajes.length}</span>
        </div>
      </div>

      {/* Miniaturas */}
      <div className="lenguajes-thumbnails">
        {lenguajes.map((lenguaje, index) => (
          <button
            key={lenguaje.id}
            className={`thumbnail ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            style={{ 
              borderColor: index === currentIndex ? lenguaje.color : 'transparent',
              backgroundColor: index === currentIndex ? `${lenguaje.color}20` : 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <div className="thumbnail-logo">
              <img 
                src={lenguaje.logo} 
                alt={lenguaje.nombre}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="thumbnail-fallback" style="color: ${lenguaje.color}">
                      ${lenguaje.nombre.substring(0, 2)}
                    </div>
                  `;
                }}
              />
            </div>
            <span className="thumbnail-name">{lenguaje.nombre}</span>
          </button>
        ))}
      </div>

      {/* Resumen de habilidades */}
      <div className="skills-summary">
        <h3 className="summary-title">Resumen de Habilidades</h3>
        <div className="summary-grid">
          <div className="summary-item">
            <div className="summary-number">{lenguajes.filter(l => l.nivel === 'Avanzado').length}</div>
            <div className="summary-label">Nivel Avanzado</div>
          </div>
          <div className="summary-item">
            <div className="summary-number">{lenguajes.filter(l => l.nivel === 'Intermedio').length}</div>
            <div className="summary-label">Nivel Intermedio</div>
          </div>
          <div className="summary-item">
            <div className="summary-number">{lenguajes.length}</div>
            <div className="summary-label">Lenguajes Totales</div>
          </div>
          <div className="summary-item">
            <div className="summary-number">3+</div>
            <div className="summary-label">Años de Experiencia</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lenguajes;