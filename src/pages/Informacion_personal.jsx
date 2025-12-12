import React, { useState, useEffect } from 'react';
import '../assent/styles/Informacion_personal.css';
import { 
  FaUser, 
  FaBirthdayCake, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope,
  FaGraduationCap,
  FaBriefcase,
  FaHeart,
  FaCode,
  FaGamepad,
  FaMusic,
  FaBook,
  FaGoogle,
  FaDatabase,
  FaDesktop,
  FaTools,
  FaRocket,
  FaStar,
  FaChartBar
} from 'react-icons/fa';
import imagenPersonal from '../assent/img/imagen1.jpg';

const InformacionPersonal = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  
  const datosPersonales = {
    nombre: "JOSE LUIS HERNANDEZ GARCES",
    edad: 23,
    fechaNacimiento: "15 de Marzo de 2000",
    nacionalidad: "Mexicano",
    ciudad: "Milpa Alta, Ciudad de México",
    telefono: "+52 56 4897 2948",
    email: "gomezluisenrique647@gmail.com",
    titulo: "Ingeniería en Sistemas Computacionales",
    titulo2: "Técnico Profesional en Ofimática",
    especialidad: "Desarrollo Full Stack"
  };

  const hobbies = [
    { icon: <FaCode />, nombre: "Programación", descripcion: "Desarrollo de aplicaciones web y móviles" },
    { icon: <FaGamepad />, nombre: "Videojuegos", descripcion: "Estrategia y aventura" },
    { icon: <FaMusic />, nombre: "Música", descripcion: "Rock alternativo y electrónica" },
    { icon: <FaBook />, nombre: "Lectura", descripcion: "Tecnología y ciencia ficción" },
    { icon: <FaHeart />, nombre: "Deportes", descripcion: "Fútbol y basquetbol" },
    { icon: <FaTools />, nombre: "Tecnología", descripcion: "Innovación y gadgets" }
  ];

  const habilidadesPersonales = [
    "Trabajo en equipo",
    "Comunicación efectiva",
    "Resolución de problemas",
    "Adaptabilidad",
    "Aprendizaje rápido",
    "Pensamiento crítico"
  ];

  const metas = [
    "Especializarme en ciberseguridad",
    "Desarrollar habilidades en análisis de datos",
    "Realizar maestría en ciencia de la computación",
    "Certificaciones en tecnologías emergentes",
    "Contribuir a proyectos innovadores"
  ];

  const habilidadesTecnicas = [
    { nombre: "Suite Google", icon: <FaGoogle />, nivel: "Avanzado" },
    { nombre: "Desarrollo Web", icon: <FaDesktop />, nivel: "Intermedio" },
    { nombre: "Bases de Datos", icon: <FaDatabase />, nivel: "Intermedio" },
    { nombre: "Ofimática", icon: <FaChartBar />, nivel: "Avanzado" },
    { nombre: "Sistemas", icon: <FaTools />, nivel: "Intermedio" },
    { nombre: "Programación", icon: <FaCode />, nivel: "Intermedio" }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(datosPersonales.email);
    alert('Email copiado al portapapeles');
  };

  return (
    <div className={`informacion-container ${isLoaded ? 'loaded' : ''}`}>
      <div className="background-animation"></div>
      
      <div className="info-header">
        <div className="header-overlay"></div>
        <div className="header-content">
          <div className="profile-image-container">
            <div className="profile-image-wrapper">
              <div className="image-glow"></div>
              <img 
                src={imagenPersonal} 
                alt="Jose Luis Hernandez Garces" 
                className="profile-image"
              />
              <div className="image-border"></div>
              <div className="image-badge">
                <FaUser className="badge-icon" />
              </div>
            </div>
          </div>
          
          <div className="header-text">
            <h1 className="info-title">
              <span className="title-gradient">{datosPersonales.nombre}</span>
            </h1>
            <p className="info-subtitle">
              <FaGraduationCap className="subtitle-icon" />
              {datosPersonales.titulo}
            </p>
            <p className="info-subtitle">
              <FaStar className="subtitle-icon" />
              {datosPersonales.titulo2}
            </p>
            
            <div className="header-stats">
              <div className="stat">
                <span className="stat-number">{datosPersonales.edad}</span>
                <span className="stat-label">Años</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <span className="stat-icon">📍</span>
                <span className="stat-label">{datosPersonales.ciudad}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="info-section">
        <div className="section-header">
          <h2 className="section-title">
            <FaUser className="section-icon" />
            Información Personal
          </h2>
          <div className="section-line"></div>
        </div>
        
        <div className="info-grid">
          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaUser />
            </div>
            <div className="info-content">
              <h3>Nombre Completo</h3>
              <p className="info-value">{datosPersonales.nombre}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaBirthdayCake />
            </div>
            <div className="info-content">
              <h3>Edad</h3>
              <p className="info-value">{datosPersonales.edad} años</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaGraduationCap />
            </div>
            <div className="info-content">
              <h3>Ingeniería</h3>
              <p className="info-value">{datosPersonales.titulo}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaStar />
            </div>
            <div className="info-content">
              <h3>Técnico</h3>
              <p className="info-value">{datosPersonales.titulo2}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaMapMarkerAlt />
            </div>
            <div className="info-content">
              <h3>Ubicación</h3>
              <p className="info-value">{datosPersonales.ciudad}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaEnvelope />
            </div>
            <div className="info-content">
              <h3>Email</h3>
              <p className="info-value email-value">{datosPersonales.email}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaPhone />
            </div>
            <div className="info-content">
              <h3>Teléfono</h3>
              <p className="info-value">{datosPersonales.telefono}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-glow"></div>
            <div className="info-icon">
              <FaBriefcase />
            </div>
            <div className="info-content">
              <h3>Especialidad</h3>
              <p className="info-value">{datosPersonales.especialidad}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="skills-section">
        <div className="section-header">
          <h2 className="section-title">
            <FaTools className="section-icon" />
            Habilidades Técnicas
          </h2>
          <div className="section-line"></div>
        </div>
        
        <div className="skills-grid">
          {habilidadesTecnicas.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-icon-wrapper">
                {skill.icon}
              </div>
              <div className="skill-content">
                <h3 className="skill-name">{skill.nombre}</h3>
                <span className="skill-level">{skill.nivel}</span>
                <div className="skill-description">
                  {skill.nombre === "Suite Google" && "Google Workspace completo"}
                  {skill.nombre === "Desarrollo Web" && "HTML, CSS, JavaScript, React"}
                  {skill.nombre === "Bases de Datos" && "SQL, MySQL, MongoDB"}
                  {skill.nombre === "Ofimática" && "Microsoft Office avanzado"}
                  {skill.nombre === "Sistemas" && "Administración y mantenimiento"}
                  {skill.nombre === "Programación" && "Lógica y algoritmos"}
                </div>
              </div>
              <div className="skill-glow"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="additional-info">
        <div className="additional-section">
          <div className="section-header">
            <h3 className="additional-title">
              <FaHeart className="additional-icon" />
              Intereses Personales
            </h3>
            <div className="section-line"></div>
          </div>
          <div className="hobbies-grid">
            {hobbies.map((hobby, index) => (
              <div key={index} className="hobby-card">
                <div className="hobby-icon">{hobby.icon}</div>
                <div className="hobby-content">
                  <h4>{hobby.nombre}</h4>
                  <p>{hobby.descripcion}</p>
                </div>
                <div className="hobby-glow"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="additional-section">
          <div className="section-header">
            <h3 className="additional-title">
              <FaUser className="additional-icon" />
              Habilidades Blandas
            </h3>
            <div className="section-line"></div>
          </div>
          <div className="skills-list">
            {habilidadesPersonales.map((habilidad, index) => (
              <div key={index} className="skill-item">
                <div className="skill-dot"></div>
                <span>{habilidad}</span>
                <div className="skill-sparkle"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="additional-section">
          <div className="section-header">
            <h3 className="additional-title">
              <FaRocket className="additional-icon" />
              Metas Profesionales
            </h3>
            <div className="section-line"></div>
          </div>
          <div className="goals-list">
            {metas.map((meta, index) => (
              <div key={index} className="goal-item">
                <div className="goal-number">{index + 1}</div>
                <div className="goal-content">
                  <span>{meta}</span>
                </div>
                <div className="goal-star">
                  <FaStar />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-section">
        <div className="section-header">
          <h2 className="section-title">
            <FaUser className="section-icon" />
            Sobre Mí
          </h2>
          <div className="section-line"></div>
        </div>
        <div className="about-content">
          <p>
            Ingeniero en Sistemas Computacionales de 23 años con formación técnica en ofimática. 
            Apasionado por la tecnología y el desarrollo de software, con interés en la innovación 
            y el aprendizaje continuo.
          </p>
          <p>
            Mi objetivo es combinar mis conocimientos en ingeniería con habilidades prácticas 
            para desarrollar soluciones tecnológicas eficientes. Busco constantemente mejorar 
            mis capacidades y contribuir a proyectos que generen impacto positivo.
          </p>
          <div className="personal-quote">
            <div className="quote-mark">"</div>
            <div className="quote-text">
              La tecnología avanza rápido; mantenerse actualizado es la clave del éxito profesional
            </div>
            <div className="quote-author">- José Luis Hernández</div>
          </div>
        </div>
      </div>

      <div className="contact-section">
        <div className="section-header">
          <h2 className="section-title">
            <FaEnvelope className="section-icon" />
            Información de Contacto
          </h2>
          <div className="section-line"></div>
        </div>
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon-container">
              <FaEnvelope className="contact-icon" />
            </div>
            <div className="contact-details">
              <h4>Correo Electrónico</h4>
              <p className="contact-value">{datosPersonales.email}</p>
              <button className="contact-action" onClick={handleCopyEmail}>
                Copiar Email
              </button>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon-container">
              <FaPhone className="contact-icon" />
            </div>
            <div className="contact-details">
              <h4>Teléfono</h4>
              <p className="contact-value">{datosPersonales.telefono}</p>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon-container">
              <FaMapMarkerAlt className="contact-icon" />
            </div>
            <div className="contact-details">
              <h4>Ubicación</h4>
              <p className="contact-value">{datosPersonales.ciudad}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InformacionPersonal;