import React, { useState } from 'react';
import '../assent/styles/SO.css';
import { FaDesktop, FaArrowLeft, FaArrowRight, FaCheckCircle, FaServer, FaLaptop, FaShieldAlt, FaTerminal } from 'react-icons/fa';

// Importar las imágenes
import windowsLogo from '../assent/img/imagen21.png';
import ubuntuLogo from '../assent/img/imagen22.png';

const SO = () => {
  // Datos de los sistemas operativos
  const sistemasOperativos = [
    {
      id: 1,
      nombre: "Windows",
      logo: windowsLogo,
      descripcion: "Sistema operativo de Microsoft. Dominio completo en Windows 10/11, administración del sistema, PowerShell scripting, gestión de usuarios y políticas de grupo.",
      tipo: "Escritorio",
      nivel: "Avanzado",
      color: "#0078D4",
      caracteristicas: [
        "Administración del sistema",
        "PowerShell scripting",
        "Políticas de grupo",
        "Resolución de problemas"
      ],
      uso: "Sistema principal de desarrollo y administración"
    },
    {
      id: 2,
      nombre: "Ubuntu",
      logo: ubuntuLogo,
      descripcion: "Distribución Linux basada en Debian. Experiencia en administración de servidores, bash scripting, gestión de paquetes, servicios y seguridad del sistema.",
      tipo: "Linux/Server",
      nivel: "Avanzado",
      color: "#E95420",
      caracteristicas: [
        "Bash scripting avanzado",
        "Administración de servidores",
        "Gestión de servicios",
        "Seguridad y firewall"
      ],
      uso: "Servidores y entornos de producción"
    },
    {
      id: 3,
      nombre: "Windows Server",
      logo: windowsLogo,
      descripcion: "Sistema operativo de servidor de Microsoft. Experiencia en Active Directory, DNS, DHCP, IIS, Hyper-V y administración de servidores en red.",
      tipo: "Servidor",
      nivel: "Intermedio",
      color: "#0078D4",
      caracteristicas: [
        "Active Directory",
        "DNS y DHCP",
        "IIS y servicios web",
        "Hyper-V y virtualización"
      ],
      uso: "Servidores empresariales"
    },
    {
      id: 4,
      nombre: "Linux Mint",
      logo: ubuntuLogo,
      descripcion: "Distribución Linux basada en Ubuntu. Conocimiento en entorno de escritorio, aplicaciones, personalización y compatibilidad con hardware.",
      tipo: "Escritorio",
      nivel: "Intermedio",
      color: "#87CF3E",
      caracteristicas: [
        "Entorno Cinnamon",
        "Gestión de paquetes",
        "Compatibilidad hardware",
        "Personalización"
      ],
      uso: "Sistema alternativo de desarrollo"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Navegación
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % sistemasOperativos.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + sistemasOperativos.length) % sistemasOperativos.length);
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

  const currentSO = sistemasOperativos[currentIndex];

  // Función para obtener el ícono según el tipo
  const getTipoIcono = (tipo) => {
    switch(tipo) {
      case 'Escritorio': return <FaLaptop />;
      case 'Servidor': return <FaServer />;
      case 'Linux/Server': return <FaTerminal />;
      default: return <FaDesktop />;
    }
  };

  return (
    <div className="so-container">
      {/* Encabezado */}
      <div className="so-header">
        <div className="so-title-section">
          <FaDesktop className="so-main-icon" />
          <h1 className="so-title">Sistemas Operativos</h1>
        </div>
        <p className="so-subtitle">
          Sistemas operativos que domino y utilizo en desarrollo y administración de sistemas
        </p>
      </div>

      {/* Carrusel Principal */}
      <div className="carousel-wrapper">
        <button 
          className="carousel-nav-btn prev-btn"
          onClick={prevSlide}
          disabled={isTransitioning}
          aria-label="Sistema operativo anterior"
        >
          <FaArrowLeft />
        </button>

        <div className="carousel-slide">
          <div className={`so-card ${isTransitioning ? 'transitioning' : ''}`}>
            {/* Logo */}
            <div className="so-logo-container">
              <div className="so-logo-wrapper">
                <img 
                  src={currentSO.logo} 
                  alt={`Logo ${currentSO.nombre}`}
                  className="so-logo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="logo-fallback" style="color: ${currentSO.color};">
                        ${currentSO.nombre.substring(0, 2)}
                      </div>
                    `;
                  }}
                />
              </div>
            </div>

            {/* Contenido */}
            <div className="so-content">
              <div className="so-header-content">
                <h2 className="so-name">{currentSO.nombre}</h2>
                <div className="so-info">
                  <span 
                    className="so-category-badge"
                    style={{ backgroundColor: currentSO.color }}
                  >
                    <span className="category-icon">
                      {getTipoIcono(currentSO.tipo)}
                    </span>
                    {currentSO.tipo}
                  </span>
                  <span className="so-level-badge" style={{ borderColor: currentSO.color }}>
                    {currentSO.nivel}
                  </span>
                </div>
              </div>

              <p className="so-description">{currentSO.descripcion}</p>

              {/* Características */}
              <div className="so-features">
                <div className="features-title">
                  <FaCheckCircle className="features-icon" style={{ color: currentSO.color }} />
                  <span>Habilidades dominadas</span>
                </div>
                <div className="features-list">
                  {currentSO.caracteristicas.map((caracteristica, index) => (
                    <div key={index} className="feature-item">
                      <div 
                        className="feature-dot" 
                        style={{ backgroundColor: currentSO.color }}
                      />
                      <span>{caracteristica}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Uso */}
              <div className="so-usage">
                <div className="usage-header">
                  <FaDesktop className="usage-icon" style={{ color: currentSO.color }} />
                  <div>
                    <div className="usage-label">Uso principal:</div>
                    <div className="usage-text">{currentSO.uso}</div>
                  </div>
                </div>
              </div>

              {/* Experiencia */}
              <div className="so-experience">
                <div className="experience-header">
                  <span className="experience-label">Nivel de dominio:</span>
                  <span className="experience-level" style={{ color: currentSO.color }}>
                    {currentSO.nivel}
                  </span>
                </div>
                <div className="experience-bar">
                  <div 
                    className="experience-fill"
                    style={{ 
                      width: currentSO.nivel === 'Avanzado' ? '100%' : '70%',
                      backgroundColor: currentSO.color 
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
          aria-label="Siguiente sistema operativo"
        >
          <FaArrowRight />
        </button>

        {/* Indicadores */}
        <div className="carousel-indicators">
          {sistemasOperativos.map((so, index) => (
            <button
              key={so.id}
              className={`indicator ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
              onClick={() => goToSlide(index)}
              style={{ 
                backgroundColor: index === currentIndex ? so.color : 'rgba(255, 255, 255, 0.3)',
                borderColor: index === currentIndex ? so.color : 'rgba(255, 255, 255, 0.1)'
              }}
              disabled={isTransitioning}
              aria-label={`Ver ${so.nombre}`}
            />
          ))}
        </div>

        {/* Contador */}
        <div className="carousel-counter">
          <span className="current-number">{currentIndex + 1}</span>
          <span className="separator">/</span>
          <span className="total-number">{sistemasOperativos.length}</span>
        </div>
      </div>

      {/* Miniaturas */}
      <div className="so-thumbnails">
        {sistemasOperativos.map((so, index) => (
          <button
            key={so.id}
            className={`thumbnail ${index === currentIndex ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            style={{ 
              borderColor: index === currentIndex ? so.color : 'transparent',
              color: index === currentIndex ? '#ffffff' : 'rgba(255, 255, 255, 0.8)'
            }}
          >
            <div className="thumbnail-logo">
              <img 
                src={so.logo} 
                alt={so.nombre}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div class="thumbnail-fallback" style="color: ${so.color};">
                      ${so.nombre.substring(0, 2)}
                    </div>
                  `;
                }}
              />
            </div>
            <span className="thumbnail-name">{so.nombre}</span>
          </button>
        ))}
      </div>

      {/* Categorías */}
      <div className="categorias-section">
        <h3 className="section-title">
          <FaDesktop className="section-icon" />
          Tipos de Sistemas Operativos
        </h3>
        <div className="categorias-grid">
          <div className="categoria-card">
            <FaLaptop className="categoria-icon" />
            <h4>Escritorio</h4>
            <p>Sistemas para computadoras personales y estaciones de trabajo</p>
          </div>
          <div className="categoria-card">
            <FaServer className="categoria-icon" />
            <h4>Servidores</h4>
            <p>Sistemas optimizados para servidores y servicios en red</p>
          </div>
          <div className="categoria-card">
            <FaShieldAlt className="categoria-icon" />
            <h4>Seguridad</h4>
            <p>Conocimiento en seguridad, firewall y políticas de acceso</p>
          </div>
        </div>
      </div>

      {/* Flujo de Trabajo */}
      <div className="workflow-section">
        <h3 className="section-title">
          <FaTerminal className="section-icon" />
          Habilidades en Sistemas Operativos
        </h3>
        <div className="workflow-steps">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <h4>Instalación</h4>
            <p>Instalación y configuración inicial</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">2</div>
            <h4>Configuración</h4>
            <p>Ajustes de red, usuarios y seguridad</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">3</div>
            <h4>Administración</h4>
            <p>Mantenimiento y optimización</p>
          </div>
          <div className="workflow-arrow">→</div>
          <div className="workflow-step">
            <div className="step-number">4</div>
            <h4>Scripting</h4>
            <p>Automatización de tareas</p>
          </div>
        </div>
      </div>

      {/* Información Adicional */}
      <div className="info-section">
        <h3 className="section-title">
          <FaShieldAlt className="section-icon" />
          Entornos de Trabajo
        </h3>
        <div className="info-grid">
          <div className="info-card">
            <h4>Ambientes de Desarrollo</h4>
            <ul>
              <li>Configuración de entornos de desarrollo</li>
              <li>Virtualización con Docker y WSL</li>
              <li>Gestores de paquetes y dependencias</li>
              <li>Configuración de IDEs y herramientas</li>
            </ul>
          </div>
          <div className="info-card">
            <h4>Servidores y Redes</h4>
            <ul>
              <li>Configuración de servidores web</li>
              <li>Gestión de redes y firewall</li>
              <li>Monitoreo y logs del sistema</li>
              <li>Backup y recuperación</li>
            </ul>
          </div>
          <div className="info-card">
            <h4>Automatización</h4>
            <ul>
              <li>Scripting en PowerShell/Bash</li>
              <li>Tareas programadas (cron/Windows Scheduler)</li>
              <li>Automatización de despliegues</li>
              <li>Gestión de contenedores</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SO;