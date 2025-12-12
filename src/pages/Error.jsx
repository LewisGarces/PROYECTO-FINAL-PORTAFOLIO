import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../assent/styles/Error.css'; 
import { FaHome, FaArrowLeft, FaSearch } from 'react-icons/fa';

const Error404 = () => {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        
        {/* Número de error con animación */}
        <div className="error-number">
          <span className="error-digit">4</span>
          <span className="error-digit zero">0</span>
          <span className="error-digit">4</span>
        </div>
        
        {/* Icono central */}
        <div className="error-icon">
          <div className="broken-link-icon">
            <div className="chain-chain"></div>
            <div className="chain-broken"></div>
          </div>
        </div>
        
        {/* Mensaje */}
        <h1 className="error-title">
          ¡Oops! Página no encontrada
        </h1>
        
        <p className="error-message">
          Parece que el enlace que seguiste se ha roto o la página 
          ha sido movida. Revisa la URL o usa la navegación principal.
        </p>
        
        {/* Botones de acción */}
        <div className="error-buttons">
          <button 
            className="error-btn error-btn-primary"
            onClick={() => navigate('/')}
          >
            <FaHome className="btn-icon" />
            Volver al Inicio
          </button>
          
          <button 
            className="error-btn error-btn-secondary"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="btn-icon" />
            Volver Atrás
          </button>
          
          <button 
            className="error-btn error-btn-tertiary"
            onClick={() => {
              // Aquí podrías agregar una función de búsqueda
              const searchQuery = prompt('¿Qué estás buscando?');
              if (searchQuery) {
                console.log('Buscando:', searchQuery);
                // Lógica de búsqueda personalizada
              }
            }}
          >
            <FaSearch className="btn-icon" />
            Buscar Contenido
          </button>
        </div>
        
        {/* Enlaces útiles */}
        <div className="useful-links">
          <p>Quizás buscas alguna de estas páginas:</p>
          <div className="link-grid">
            <button onClick={() => navigate('/')} className="link-item">
              Inicio
            </button>
            <button onClick={() => navigate('/proyectos')} className="link-item">
              Proyectos
            </button>
            <button onClick={() => navigate('/curriculum')} className="link-item">
              Curriculum
            </button>
            <button onClick={() => navigate('/contacto')} className="link-item">
              Contacto
            </button>
          </div>
        </div>
        
        {/* Animación decorativa */}
        <div className="error-animation">
          <div className="floating-dot dot-1"></div>
          <div className="floating-dot dot-2"></div>
          <div className="floating-dot dot-3"></div>
        </div>
        
      </div>
    </div>
  );
};

export default Error404;