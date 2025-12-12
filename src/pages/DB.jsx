import React, { useState } from 'react';
import '../assent/styles/DB.css';
import { FaDatabase, FaArrowLeft, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

// Importar las imágenes
import mysqlLogo from '../assent/img/imagen15.png';
import mariadbLogo from '../assent/img/imagen16.png';
import sqlserverLogo from '../assent/img/imagen17.png';
import postgresqlLogo from '../assent/img/imagen18.png';
import mongodbLogo from '../assent/img/imagen19.png';
import accessLogo from '../assent/img/imagen20.png';

const DB = () => {
  // Datos de las bases de datos con imports directos
  const databases = [
    {
      id: 1,
      nombre: "MySQL",
      logo: mysqlLogo,
      descripcion: "Sistema de gestión de bases de datos relacional de código abierto. Dominio en diseño de esquemas, optimización de consultas, índices, replicación y respaldo.",
      tipo: "Relacional",
      nivel: "Avanzado",
      color: "#00758F",
      caracteristicas: [
        "Diseño de esquemas complejos",
        "Optimización de consultas",
        "Replicación y clustering",
        "Respaldo y recuperación"
      ]
    },
    {
      id: 2,
      nombre: "MariaDB",
      logo: mariadbLogo,
      descripcion: "Fork de MySQL, compatible y con mejoras de rendimiento. Experiencia en migraciones, particionamiento y motores de almacenamiento avanzados.",
      tipo: "Relacional",
      nivel: "Avanzado",
      color: "#003545",
      caracteristicas: [
        "Migración desde MySQL",
        "Particionamiento avanzado",
        "Motores de almacenamiento",
        "Replicación Galera"
      ]
    },
    {
      id: 3,
      nombre: "SQL Server",
      logo: sqlserverLogo,
      descripcion: "Sistema de gestión de bases de datos de Microsoft. Experto en T-SQL, Integration Services, Reporting Services y AlwaysOn Availability Groups.",
      tipo: "Relacional",
      nivel: "Avanzado",
      color: "#CC2927",
      caracteristicas: [
        "T-SQL avanzado",
        "SSIS y SSRS",
        "AlwaysOn HA",
        "Performance Tuning"
      ]
    },
    {
      id: 4,
      nombre: "PostgreSQL",
      logo: postgresqlLogo,
      descripcion: "Sistema de base de datos objeto-relacional de código abierto. Dominio en PostgreSQL con JSONB, full-text search y extensiones PostGIS.",
      tipo: "Relacional",
      nivel: "Intermedio",
      color: "#336791",
      caracteristicas: [
        "JSONB y documentos",
        "Full-text search",
        "Transacciones ACID",
        "Extensiones PostGIS"
      ]
    },
    {
      id: 5,
      nombre: "MongoDB",
      logo: mongodbLogo,
      descripcion: "Base de datos NoSQL orientada a documentos. Experiencia en agregaciones complejas, índices, sharding y replicación.",
      tipo: "NoSQL",
      nivel: "Intermedio",
      color: "#47A248",
      caracteristicas: [
        "Agregaciones complejas",
        "Índices compuestos",
        "Sharding y replicación",
        "Cambio de streams"
      ]
    },
    {
      id: 6,
      nombre: "Microsoft Access",
      logo: accessLogo,
      descripcion: "Sistema de gestión de bases de datos para escritorio. Dominio en desarrollo rápido de aplicaciones de escritorio con interfaces gráficas.",
      tipo: "Relacional",
      nivel: "Avanzado",
      color: "#A4373A",
      caracteristicas: [
        "Desarrollo rápido",
        "Interfaces gráficas",
        "Reportes complejos",
        "Integración Office"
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
      setCurrentIndex((prev) => (prev + 1) % databases.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + databases.length) % databases.length);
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

  const currentDB = databases[currentIndex];

  return (
    <div className="db-container">
      {/* Encabezado */}
      <div className="db-header">
        <div className="db-title-section">
          <FaDatabase className="db-main-icon" />
          <h1 className="db-title">Bases de Datos</h1>
        </div>
        <p className="db-subtitle">
          Sistemas de gestión de bases de datos que domino y utilizo profesionalmente
        </p>
      </div>

      {/* Carrusel Principal */}
      <div className="carousel-wrapper">
        <button 
          className="carousel-nav-btn prev-btn"
          onClick={prevSlide}
          disabled={isTransitioning}
          aria-label="Base de datos anterior"
        >
          <FaArrowLeft />
        </button>

        <div className="carousel-slide">
          <div className={`db-card ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Logo */}
            <div className="db-logo-container">
              <div className="db-logo-wrapper">
                <img 
                  src={currentDB.logo} 
                  alt={`Logo ${currentDB.nombre}`}
                  className="db-logo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="logo-fallback" style="color: ${currentDB.color};">
                        ${currentDB.nombre.substring(0, 2)}
                      </div>
                    `;
                  }}
                />
              </div>
            </div>

            {/* Contenido */}
            <div className="db-content">
              <div className="db-header-content">
                <h2 className="db-name">{currentDB.nombre}</h2>
                <div className="db-info">
                  <span 
                    className="db-category-badge"
                    style={{ backgroundColor: currentDB.color }}
                  >
                    {currentDB.tipo}
                  </span>
                  <span className="db-level-badge" style={{ borderColor: currentDB.color }}>
                    {currentDB.nivel}
                  </span>
                </div>
              </div>

              <p className="db-description">{currentDB.descripcion}</p>

              {/* Características */}
              <div className="db-features">
                <div className="features-title">
                  <FaCheckCircle className="features-icon" style={{ color: currentDB.color }} />
                  <span>Características dominadas</span>
                </div>
                <div className="features-list">
                  {currentDB.caracteristicas.map((caracteristica, index) => (
                    <div key={index} className="feature-item">
                      <div 
                        className="feature-dot" 
                        style={{ backgroundColor: currentDB.color }}
                      />
                      <span>{caracteristica}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experiencia */}
              <div className="db-experience">
                <div className="experience-header">
                  <span className="experience-label">Nivel de dominio:</span>
                  <span className="experience-level" style={{ color: currentDB.color }}>
                    {currentDB.nivel}
                  </span>
                </div>
                <div className="experience-bar">
                  <div 
                    className="experience-fill"
                    style={{ 
                      width: currentDB.nivel === 'Avanzado' ? '100%' : '70%',
                      backgroundColor: currentDB.color 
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
          aria-label="Siguiente base de datos"
        >
          <FaArrowRight />
        </button>

        {/* Indicadores */}
        <div className="carousel-indicators">
          {databases.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
              onClick={() => goToSlide(index)}
              style={{ 
                backgroundColor: index === currentIndex ? databases[index].color : 'rgba(255, 255, 255, 0.3)',
                borderColor: index === currentIndex ? databases[index].color : 'rgba(255, 255, 255, 0.1)'
              }}
              disabled={isTransitioning}
              aria-label={`Ver ${databases[index].nombre}`}
            />
          ))}
        </div>

        {/* Contador */}
        <div className="carousel-counter">
          <span className="current-number">{currentIndex + 1}</span>
          <span className="separator">/</span>
          <span className="total-number">{databases.length}</span>
        </div>
      </div>

      {/* Miniaturas */}
      <div className="db-thumbnails">
        {databases.map((db, index) => (
          <button
            key={db.id}
            className={`thumbnail ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            style={{ 
              borderColor: index === currentIndex ? db.color : 'transparent',
              color: index === currentIndex ? '#ffffff' : 'rgba(255, 255, 255, 0.8)'
            }}
          >
            <div className="thumbnail-logo">
              <img 
                src={db.logo} 
                alt={db.nombre}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="thumbnail-fallback" style="color: ${db.color};">
                      ${db.nombre.substring(0, 2)}
                    </div>
                  `;
                }}
              />
            </div>
            <span className="thumbnail-name">{db.nombre}</span>
          </button>
        ))}
      </div>

      {/* Categorías */}
      <div className="categorias-section">
        <h3 className="section-title">
          <FaDatabase className="section-icon" />
          Tipos de Bases de Datos
        </h3>
        <div className="categorias-grid">
          <div className="categoria-card">
            <FaDatabase className="categoria-icon" />
            <h4>Relacionales (SQL)</h4>
            <p>Bases de datos estructuradas con tablas, relaciones ACID y SQL estándar</p>
          </div>
          <div className="categoria-card">
            <FaDatabase className="categoria-icon" />
            <h4>NoSQL</h4>
            <p>Bases de datos no relacionales para datos no estructurados o semiestructurados</p>
          </div>
          <div className="categoria-card">
            <FaDatabase className="categoria-icon" />
            <h4>Orientadas a Documentos</h4>
            <p>Almacenamiento de documentos JSON/BSON con esquemas flexibles</p>
          </div>
        </div>
      </div>

      {/* Flujo de Trabajo */}
      <div className="workflow-section">
        <h3 className="section-title">
          <FaDatabase className="section-icon" />
          Flujo de Trabajo con Bases de Datos
        </h3>
        <div className="workflow-steps">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <h4>Diseño</h4>
            <p>Modelado de esquemas y normalización</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">2</div>
            <h4>Implementación</h4>
            <p>Creación de tablas, índices y relaciones</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">3</div>
            <h4>Optimización</h4>
            <p>Tuning de consultas y performance</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">4</div>
            <h4>Mantenimiento</h4>
            <p>Respaldo, replicación y seguridad</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DB;