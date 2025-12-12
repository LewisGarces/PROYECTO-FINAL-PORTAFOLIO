import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../assent/styles/Bienvenida.css';
import { FaArrowRight, FaMouse, FaChevronDown } from 'react-icons/fa';

const Bienvenida = () => {
    const [loaded, setLoaded] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [scrollProgress, setScrollProgress] = useState(0);
    
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoaded(true);
        }, 300);
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = totalScroll / windowHeight;
            setScrollProgress(scroll);
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('scroll', handleScroll);
        
        return () => {
            clearTimeout(timer);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className="bienvenida-container">
            <div className="background-layers">
                <div 
                    className="layer layer-1"
                    style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
                ></div>
                <div 
                    className="layer layer-2"
                    style={{ transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)` }}
                ></div>
                <div 
                    className="layer layer-3"
                    style={{ transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)` }}
                ></div>
            </div>
            <div className="particles-container">
                {[...Array(15)].map((_, i) => (
                    <div 
                        key={i} 
                        className="particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            width: `${Math.random() * 4 + 2}px`,
                            height: `${Math.random() * 4 + 2}px`
                        }}
                    ></div>
                ))}
            </div>
            <div className="decorative-lines">
                <div className="line line-1"></div>
                <div className="line line-2"></div>
                <div className="line line-3"></div>
                <div className="line line-4"></div>
            </div>
            <div className="main-content-wrapper">
                <div className={`content-card ${loaded ? 'loaded' : ''}`}>
                    <div className="card-header">
                        <div className="logo-container">
                            <span className="logo-icon">💼</span>
                            <div className="logo-text">
                                <span className="logo-main">Portafolio</span>
                                <span className="logo-sub">Digital</span>
                            </div>
                        </div>
                        
                        <div className="header-decoration">
                            <span className="decoration-dot"></span>
                            <span className="decoration-dot"></span>
                            <span className="decoration-dot"></span>
                        </div>
                    </div>
                    <div className="title-wrapper">
                        <h1 className="main-title">
                            <span className="title-line line-1">
                                <span className="title-word">¡</span>
                                <span className="title-word">Bienvenido</span>
                                <span className="title-word">!</span>
                            </span>
                        </h1>
                        
                        <div className="title-underline">
                            <div className="underline-bar"></div>
                            <div className="underline-accent"></div>
                        </div>
                    </div>
                    
                    
                    <div className="subtitle-container">
                        <h2 className="subtitle">
                            Portafolio <span className="highlight-text">Profesional</span>
                        </h2>
                        <div className="subtitle-line"></div>
                    </div>
                    
                    
                    <div className="description-container">
                        <p className="description">
                            <span className="quote-mark left">"</span>
                            Explora mi trayectoria profesional, proyectos destacados 
                            y experiencia en desarrollo de software
                            <span className="quote-mark right">"</span>
                        </p>
                        <div className="description-decoration">
                            <div className="deco-line"></div>
                            <div className="deco-diamond"></div>
                            <div className="deco-line"></div>
                        </div>
                    </div>
                    
                    
                    <div className="button-container">
                        <Link to="/informacion-personal" className="main-button">
                            <span className="button-content">
                                <span className="button-text">Entrar al Portafolio</span>
                                <span className="button-icon">
                                    <FaArrowRight />
                                </span>
                            </span>
                            <span className="button-glow"></span>
                            <span className="button-border"></span>
                        </Link>
                        
                        
                        <div className="scroll-indicator">
                            <div className="scroll-icon">
                                <FaMouse />
                            </div>
                            <div className="scroll-text">Haz clic para comenzar</div>
                            <div className="scroll-arrow">
                                <FaChevronDown />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
           
            <div className="progress-bar">
                <div 
                    className="progress-fill"
                    style={{ width: `${scrollProgress * 100}%` }}
                ></div>
            </div>
            
        
            <div className="signature-container">
                <span className="signature">Desarrollado con Lewis Garces</span>
            </div>
        </div>
    );
};

export default Bienvenida;