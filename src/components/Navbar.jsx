import { NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../assent/styles/Navbar.css';
import { 
  FaHome,
  FaUser,
  FaBriefcase,
  FaFileAlt,
  FaCode,
  FaDatabase,
  FaTools,
  FaDesktop,
  FaLayerGroup,
  FaProjectDiagram,
  FaBars,
  FaTimes
} from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Detectar scroll para efectos
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll al top al cambiar de página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // No mostrar navbar en la página de bienvenida
  const hideNavbar = location.pathname === '/';
  if (hideNavbar) return null;

  // Enlaces de navegación EN EL ORDEN EXACTO
  const navItems = [
    { 
      path: "/", 
      name: "Inicio", 
      icon: <FaHome />,
      color: "#4CAF50"
    },
    { 
      path: "/informacion-personal", 
      name: "Sobre Mí", 
      icon: <FaUser />,
      color: "#2196F3"
    },
    { 
      path: "/perfil-profesional", 
      name: "Perfil", 
      icon: <FaBriefcase />,
      color: "#FF9800"
    },
    { 
      path: "/curriculum", 
      name: "CV", 
      icon: <FaFileAlt />,
      color: "#9C27B0"
    },
    { 
      path: "/lenguajes", 
      name: "Lenguajes", 
      icon: <FaCode />,
      color: "#00BCD4"
    },
    { 
      path: "/bases-de-datos", 
      name: "Bases de Datos", 
      icon: <FaDatabase />,
      color: "#607D8B"
    },
    { 
      path: "/tecnologias-herramientas", 
      name: "Tecnologías", 
      icon: <FaTools />,
      color: "#795548"
    },
    { 
      path: "/sistemas-operativos", 
      name: "Sistemas Operativos", 
      icon: <FaDesktop />,
      color: "#3F51B5"
    },
    { 
      path: "/frameworks-librerias", 
      name: "Frameworks", 
      icon: <FaLayerGroup />,
      color: "#FF5722"
    },
    { 
      path: "/proyectos", 
      name: "Proyectos", 
      icon: <FaProjectDiagram />,
      color: "#E91E63"
    }
  ];

  return (
    <>
      {/* Navbar principal */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo/Brand */}
          <div className="navbar-brand">
            <div className="brand-logo">
              <div className="logo-icon">P</div>
              <div className="logo-glow"></div>
            </div>
            <span className="brand-text">Portafolio</span>
          </div>

          {/* Menú para desktop - 10 OPCIONES EXACTAS */}
          <div className="navbar-menu">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                  style={{ '--item-color': item.color }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                  {isActive && (
                    <div className="active-indicator" style={{ backgroundColor: item.color }}></div>
                  )}
                  <div className="link-hover-effect" style={{ backgroundColor: item.color }}></div>
                </NavLink>
              );
            })}
          </div>

          {/* Contador de opciones (solo desktop) */}
          <div className="nav-counter">
            <span className="counter-number">10</span>
            <span className="counter-text">Secciones</span>
          </div>

          {/* Botón hamburguesa para móvil */}
          <button 
            className="navbar-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            <div className="hamburger-icon">
              <span className={`line ${isOpen ? 'open' : ''}`}></span>
              <span className={`line ${isOpen ? 'open' : ''}`}></span>
              <span className={`line ${isOpen ? 'open' : ''}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      <div className={`navbar-mobile ${isOpen ? 'open' : ''}`}>
        <div className="mobile-container">
          <div className="mobile-header">
            <h3 className="mobile-title">Navegación</h3>
            <button 
              className="mobile-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <FaTimes />
            </button>
          </div>
          
          <div className="mobile-items">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`mobile-item ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                  style={{ '--item-color': item.color }}
                >
                  <div className="mobile-item-content">
                    <div className="mobile-icon-container">
                      <span className="mobile-icon" style={{ color: item.color }}>
                        {item.icon}
                      </span>
                      {isActive && (
                        <div className="mobile-active-dot" style={{ backgroundColor: item.color }}></div>
                      )}
                    </div>
                    <span className="mobile-item-text">{item.name}</span>
                    <span className="mobile-item-arrow">→</span>
                  </div>
                  <div className="mobile-item-hover" style={{ backgroundColor: item.color }}></div>
                </NavLink>
              );
            })}
          </div>
          
          <div className="mobile-footer">
            <div className="mobile-total">
              <span className="total-number">10</span>
              <span className="total-text">secciones disponibles</span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay para móvil */}
      {isOpen && (
        <div 
          className="navbar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;