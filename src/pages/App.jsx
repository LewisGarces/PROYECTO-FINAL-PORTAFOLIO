import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from '../components/Navbar';
import Bienvenida from '../pages/Bienvenida';
import Error from '../pages/Error';
import Curriculum_vitae from '../pages/Curriculum_vitae';
import Informacion_personal from '../pages/Informacion_personal';
import Perfil_profesional from '../pages/Perfil_profesional';
import Lenguajes from '../pages/Lenguajes';
import Tecnologias from '../pages/Tecnologias';
import DB from '../pages/DB';
import SO from '../pages/SO';
import Frameworks from '../pages/Frameworks';
import Proyectos from '../pages/Proyectos';
import Contacto from '../pages/Contacto';
import RutasPublicas from '../routes/RutasPublicas';
import RutasPrivadas from '../routes/RutasPrivadas';

const App = () => {
  return (
    <BrowserRouter basename="/lewis">
      <Navbar />
      <Routes>
        <Route path="/" element={<RutasPublicas><Bienvenida /></RutasPublicas>} />
        <Route path="/informacion-personal" element={<RutasPublicas><Informacion_personal /></RutasPublicas>} />
        <Route path="/perfil-profesional" element={<RutasPublicas><Perfil_profesional /></RutasPublicas>} />
        <Route path="/curriculum" element={<RutasPublicas><Curriculum_vitae /></RutasPublicas>} />
        <Route path="/lenguajes" element={<RutasPublicas><Lenguajes /></RutasPublicas>} />
        <Route path="/tecnologias-herramientas" element={<RutasPublicas><Tecnologias /></RutasPublicas>} />
        <Route path="/bases-de-datos" element={<RutasPublicas><DB /></RutasPublicas>} />
        <Route path="/sistemas-operativos" element={<RutasPublicas><SO /></RutasPublicas>} />
        <Route path="/frameworks-librerias" element={<RutasPublicas><Frameworks /></RutasPublicas>} />
        <Route path="/proyectos" element={<RutasPublicas><Proyectos /></RutasPublicas>} />
        <Route path="/contacto" element={<RutasPublicas><Contacto /></RutasPublicas>} />
        <Route path="/admin" element={<RutasPrivadas><Bienvenida /></RutasPrivadas>} />
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;