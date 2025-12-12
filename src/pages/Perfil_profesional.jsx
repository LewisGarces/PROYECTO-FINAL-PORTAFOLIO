import React, { useState } from 'react';
import '../assent/styles/Perfil_profesional.css';
import { 
  FaGraduationCap, 
  FaLaptopCode, 
  FaDesktop, 
  FaDatabase, 
  FaNetworkWired,
  FaTools,
  FaChartLine,
  FaUsers,
  FaLightbulb,
  FaCode,
  FaFileExcel,
  FaFileWord,
  FaFilePowerpoint,
  FaCheck  // Añadido aquí en los imports principales
} from 'react-icons/fa';

const PerfilProfesional = () => {
  const [activeTab, setActiveTab] = useState('ingenieria');

  // Datos de la carrera de Ingeniería en Sistemas Computacionales
  const ingenieriaSistemas = {
    titulo: "Ingeniería en Sistemas Computacionales",
    descripcion: "Profesional especializado en el diseño, desarrollo, implementación y mantenimiento de sistemas informáticos y tecnológicos. Capacitado para resolver problemas complejos mediante soluciones tecnológicas innovadoras.",
    
    habilidades: [
      { icon: <FaLaptopCode />, nombre: "Desarrollo de Software", descripcion: "Creación de aplicaciones web, móviles y de escritorio" },
      { icon: <FaDatabase />, nombre: "Gestión de Bases de Datos", descripcion: "Diseño e implementación de sistemas de bases de datos" },
      { icon: <FaNetworkWired />, nombre: "Redes y Telecomunicaciones", descripcion: "Configuración y administración de redes informáticas" },
      { icon: <FaChartLine />, nombre: "Análisis de Sistemas", descripcion: "Evaluación y optimización de sistemas existentes" },
      { icon: <FaTools />, nombre: "Soporte Técnico", descripcion: "Mantenimiento y reparación de equipos y software" },
      { icon: <FaUsers />, nombre: "Gestión de Proyectos", descripcion: "Coordinación de equipos y recursos tecnológicos" }
    ],
    
    areasDominio: [
      "Programación y Desarrollo",
      "Infraestructura Tecnológica",
      "Ciberseguridad",
      "Inteligencia Artificial",
      "Cloud Computing",
      "IoT (Internet de las Cosas)"
    ],
    
    proyectosEjemplo: [
      "Sistemas de Gestión Empresarial (ERP)",
      "Aplicaciones Web y Móviles",
      "Plataformas E-commerce",
      "Sistemas de Bases de Datos",
      "Redes de Comunicación"
    ]
  };

  // Datos de la carrera Técnico Profesional en Ofimática
  const tecnicoOfimatica = {
    titulo: "Técnico Profesional en Ofimática",
    descripcion: "Especialista en el manejo avanzado de herramientas ofimáticas y suites de productividad. Capacitado para optimizar procesos administrativos y de gestión documental mediante tecnología digital.",
    
    habilidades: [
      { icon: <FaFileWord />, nombre: "Procesamiento de Textos", descripcion: "Creación y edición avanzada de documentos" },
      { icon: <FaFileExcel />, nombre: "Hojas de Cálculo", descripcion: "Análisis de datos y creación de reportes" },
      { icon: <FaFilePowerpoint />, nombre: "Presentaciones", descripcion: "Diseño de presentaciones profesionales" },
      { icon: <FaDesktop />, nombre: "Sistemas Operativos", descripcion: "Manejo avanzado de Windows y Linux" },
      { icon: <FaCode />, nombre: "Automatización", descripcion: "Macros y automatización de tareas" },
      { icon: <FaLightbulb />, nombre: "Solución de Problemas", descripcion: "Resolución de incidencias ofimáticas" }
    ],
    
    areasDominio: [
      "Suite Microsoft Office 365",
      "Google Workspace",
      "Gestión Documental",
      "Organización de Archivos Digitales",
      "Comunicación Digital",
      "Productividad Empresarial"
    ],
    
    proyectosEjemplo: [
      "Automatización de Reportes",
      "Gestión de Documentos Corporativos",
      "Creación de Plantillas Empresariales",
      "Capacitación en Herramientas Ofimáticas",
      "Migración a Sistemas Digitales"
    ]
  };

  // Datos de competencias combinadas
  const competenciasCombinadas = [
    "Capacidad de análisis y resolución de problemas",
    "Adaptabilidad a nuevas tecnologías",
    "Trabajo en equipo multidisciplinario",
    "Comunicación efectiva técnico-no técnico",
    "Pensamiento lógico y estructurado",
    "Aprendizaje continuo y autodidacta"
  ];

  return (
    <div className="perfil-container">
      {/* Encabezado */}
      <div className="perfil-header">
        <div className="perfil-title-section">
          <FaGraduationCap className="perfil-main-icon" />
          <h1 className="perfil-title">Perfil Profesional</h1>
        </div>
        <p className="perfil-subtitle">
          Combinación estratégica de formación técnica y de ingeniería para ofrecer soluciones tecnológicas integrales
        </p>
      </div>

      {/* Tabs de navegación */}
      <div className="tabs-container">
        <button 
          className={`tab-btn ${activeTab === 'ingenieria' ? 'active' : ''}`}
          onClick={() => setActiveTab('ingenieria')}
        >
          <FaLaptopCode className="tab-icon" />
          Ingeniería en Sistemas
        </button>
        <button 
          className={`tab-btn ${activeTab === 'ofimatica' ? 'active' : ''}`}
          onClick={() => setActiveTab('ofimatica')}
        >
          <FaDesktop className="tab-icon" />
          Técnico en Ofimática
        </button>
        <button 
          className={`tab-btn ${activeTab === 'combinado' ? 'active' : ''}`}
          onClick={() => setActiveTab('combinado')}
        >
          <FaUsers className="tab-icon" />
          Perfil Combinado
        </button>
      </div>

      {/* Contenido de la pestaña activa */}
      <div className="tab-content">
        {activeTab === 'ingenieria' && (
          <div className="ingenieria-content">
            <div className="carrera-header">
              <h2 className="carrera-title">{ingenieriaSistemas.titulo}</h2>
              <p className="carrera-description">{ingenieriaSistemas.descripcion}</p>
            </div>

            {/* Habilidades */}
            <div className="habilidades-section">
              <h3 className="section-title">
                <FaLaptopCode className="section-icon" />
                Habilidades Especializadas
              </h3>
              <div className="habilidades-grid">
                {ingenieriaSistemas.habilidades.map((habilidad, index) => (
                  <div key={index} className="habilidad-card">
                    <div className="habilidad-icon">
                      {habilidad.icon}
                    </div>
                    <h4 className="habilidad-nombre">{habilidad.nombre}</h4>
                    <p className="habilidad-descripcion">{habilidad.descripcion}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Áreas de dominio */}
            <div className="areas-section">
              <h3 className="section-title">
                <FaChartLine className="section-icon" />
                Áreas de Dominio
              </h3>
              <div className="areas-grid">
                {ingenieriaSistemas.areasDominio.map((area, index) => (
                  <div key={index} className="area-item">
                    <FaTools className="area-icon" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Proyectos ejemplo */}
            <div className="proyectos-section">
              <h3 className="section-title">
                <FaCode className="section-icon" />
                Proyectos Ejemplo
              </h3>
              <div className="proyectos-list">
                {ingenieriaSistemas.proyectosEjemplo.map((proyecto, index) => (
                  <div key={index} className="proyecto-item">
                    <div className="proyecto-indicator"></div>
                    <span>{proyecto}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ofimatica' && (
          <div className="ofimatica-content">
            <div className="carrera-header">
              <h2 className="carrera-title">{tecnicoOfimatica.titulo}</h2>
              <p className="carrera-description">{tecnicoOfimatica.descripcion}</p>
            </div>

            {/* Habilidades */}
            <div className="habilidades-section">
              <h3 className="section-title">
                <FaDesktop className="section-icon" />
                Habilidades Ofimáticas
              </h3>
              <div className="habilidades-grid">
                {tecnicoOfimatica.habilidades.map((habilidad, index) => (
                  <div key={index} className="habilidad-card">
                    <div className="habilidad-icon">
                      {habilidad.icon}
                    </div>
                    <h4 className="habilidad-nombre">{habilidad.nombre}</h4>
                    <p className="habilidad-descripcion">{habilidad.descripcion}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Áreas de dominio */}
            <div className="areas-section">
              <h3 className="section-title">
                <FaTools className="section-icon" />
                Herramientas Dominadas
              </h3>
              <div className="areas-grid">
                {tecnicoOfimatica.areasDominio.map((area, index) => (
                  <div key={index} className="area-item">
                    <FaFileExcel className="area-icon" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Proyectos ejemplo */}
            <div className="proyectos-section">
              <h3 className="section-title">
                <FaLightbulb className="section-icon" />
                Aplicaciones Prácticas
              </h3>
              <div className="proyectos-list">
                {tecnicoOfimatica.proyectosEjemplo.map((proyecto, index) => (
                  <div key={index} className="proyecto-item">
                    <div className="proyecto-indicator"></div>
                    <span>{proyecto}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'combinado' && (
          <div className="combinado-content">
            <div className="combinado-header">
              <h2 className="combinado-title">Perfil Profesional Integral</h2>
              <p className="combinado-description">
                La combinación de Ingeniería en Sistemas con Técnico en Ofimática me permite ofrecer 
                soluciones tecnológicas completas, desde el desarrollo de software hasta la optimización 
                de procesos administrativos.
              </p>
            </div>

            {/* Ventajas competitivas */}
            <div className="ventajas-section">
              <h3 className="section-title">
                <FaLightbulb className="section-icon" />
                Ventajas Competitivas
              </h3>
              <div className="ventajas-grid">
                <div className="ventaja-card">
                  <div className="ventaja-icon">🔄</div>
                  <h4>Integración Tecnológica</h4>
                  <p>Capacidad de unir desarrollo técnico con herramientas de productividad empresarial</p>
                </div>
                <div className="ventaja-card">
                  <div className="ventaja-icon">⚡</div>
                  <h4>Optimización de Procesos</h4>
                  <p>Automatización de tareas administrativas mediante soluciones tecnológicas</p>
                </div>
                <div className="ventaja-card">
                  <div className="ventaja-icon">🎯</div>
                  <h4>Visión Integral</h4>
                  <p>Comprensión completa del flujo de información en organizaciones</p>
                </div>
                <div className="ventaja-card">
                  <div className="ventaja-icon">🤝</div>
                  <h4>Comunicación Efectiva</h4>
                  <p>Capacidad de traducir necesidades empresariales en soluciones tecnológicas</p>
                </div>
              </div>
            </div>

            {/* Competencias combinadas */}
            <div className="competencias-section">
              <h3 className="section-title">
                <FaUsers className="section-icon" />
                Competencias Clave
              </h3>
              <div className="competencias-list">
                {competenciasCombinadas.map((competencia, index) => (
                  <div key={index} className="competencia-item">
                    <FaCheck className="competencia-icon" />
                    <span>{competencia}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Aplicación práctica */}
            <div className="aplicacion-section">
              <h3 className="section-title">
                <FaChartLine className="section-icon" />
                Aplicación en Proyectos
              </h3>
              <div className="aplicacion-content">
                <div className="aplicacion-item">
                  <h4>Desarrollo + Automatización</h4>
                  <p>Crear sistemas que además optimicen procesos administrativos internos</p>
                </div>
                <div className="aplicacion-item">
                  <h4>Capacitación Integral</h4>
                  <p>Entrenar equipos tanto en sistemas complejos como en herramientas básicas</p>
                </div>
                <div className="aplicacion-item">
                  <h4>Migraciones Completas</h4>
                  <p>Liderar procesos de digitalización considerando todos los aspectos operativos</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resumen profesional */}
      <div className="resumen-section">
        <h3 className="section-title">
          <FaGraduationCap className="section-icon" />
          Valor Profesional Agregado
        </h3>
        <div className="resumen-content">
          <p>
            Mi formación dual me permite abordar proyectos tecnológicos desde múltiples perspectivas: 
            la visión estratégica del ingeniero de sistemas combinada con la eficiencia operativa del 
            técnico en ofimática. Esto resulta en soluciones que no solo son técnicamente sólidas, 
            sino también prácticas y adaptadas a las necesidades reales de las organizaciones.
          </p>
          <div className="resumen-highlights">
            <span className="highlight">🎓 Doble especialización</span>
            <span className="highlight">💡 Soluciones integrales</span>
            <span className="highlight">🚀 Implementación práctica</span>
            <span className="highlight">📈 Optimización continua</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfilProfesional;