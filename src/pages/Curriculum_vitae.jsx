import React, { useState } from 'react';
import '../assent/styles/Curriculum_vitae.css';
import { FaExternalLinkAlt, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

// Importar las imágenes
import imagen2 from '../assent/img/imagen2.png';
import imagen3 from '../assent/img/imagen3.png';

const Curriculum_vitae = () => {
  const curriculumImages = [
    {
      id: 1,
      src: imagen2,
      alt: "Curriculum Vitae - Página 1",
      titulo: "Curriculum - Información Personal"
    },
    {
      id: 2,
      src: imagen3,
      alt: "Curriculum Vitae - Página 2",
      titulo: "Curriculum - Experiencia y Educación"
    },
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const pdfUrl = "https://www.canva.com/design/DAG662o9giM/91Zmzv3LRZEcWR3ZDFcI3w/edit?utm_content=DAG662o9giM&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton";

  const nextImage = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImage((prev) => (prev + 1) % curriculumImages.length);
      setIsTransitioning(false);
    }, 500);
  };

  const prevImage = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImage((prev) => (prev - 1 + curriculumImages.length) % curriculumImages.length);
      setIsTransitioning(false);
    }, 500);
  };

  const goToImage = (index) => {
    if (isTransitioning || index === currentImage) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImage(index);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="curriculum-container">
      <div className="curriculum-header">
        <h1 className="curriculum-title">Mi Curriculum Vitae</h1>
        <p className="curriculum-subtitle">Diseñado profesionalmente en Canva - Visualiza mi CV completo</p>
      </div>

      <div className="carousel-container">
        <button className="carousel-btn prev-btn" onClick={prevImage} disabled={isTransitioning}>
          <FaArrowLeft />
        </button>

        <div className="slide-content">
          <div className={`image-wrapper ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
            <img 
              src={curriculumImages[currentImage].src} 
              alt={curriculumImages[currentImage].alt}
              className="curriculum-image"
              onError={(e) => {
                console.error("Error cargando imagen:", curriculumImages[currentImage].src);
                e.target.onerror = null;
                e.target.alt = "Imagen no disponible";
              }}
            />
          </div>
          <div className="image-overlay">
            <h3 className="image-title">{curriculumImages[currentImage].titulo}</h3>
          </div>
        </div>

        <button className="carousel-btn next-btn" onClick={nextImage} disabled={isTransitioning}>
          <FaArrowRight />
        </button>

        <div className="image-indicators">
          {curriculumImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentImage ? 'active' : ''} ${isTransitioning ? 'disabled' : ''}`}
              onClick={() => goToImage(index)}
              disabled={isTransitioning}
            />
          ))}
        </div>
      </div>

      <div className="action-buttons">
        <a 
          href={pdfUrl} 
          className="action-btn canva-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaExternalLinkAlt className="btn-icon" />
          Ver en Canva
        </a>
      </div>

      <div className="page-indicator">
        <span className="current-page">{currentImage + 1}</span>
        <span className="separator">/</span>
        <span className="total-pages">{curriculumImages.length}</span>
      </div>
      
      <div className="curriculum-note">
        <p>Nota: Este CV fue diseñado profesionalmente utilizando Canva Design Studio.</p>
      </div>
    </div>
  );
};

export default Curriculum_vitae;