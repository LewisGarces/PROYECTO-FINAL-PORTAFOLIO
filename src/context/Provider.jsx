import { useReducer } from "react";
import Contexto from "./Contexto.jsx";
import MiReducer from './MiReducer.jsx';
import types from './types.js';

const inicio = () => {
    const sesion = localStorage.getItem("usuario"); 
    return {
        logueado: !!sesion,
        usuario: sesion ? JSON.parse(sesion) : null
    };
};

const Provider = ({ children }) => {
    const [logeado, dispatch] = useReducer(MiReducer, {}, inicio);

    const login = (datos) => {
        // Si `datos.usuario` NO está anidado:
        const usuarioData = {
            id: datos.id,
            usuario: datos.usuario,
            rol: String(datos.rol),
            token: datos.token,
            authHeader: `Back ${datos.token}`
        };

        const action = {
            type: types.login,
            usuario: usuarioData
        };

        localStorage.setItem("usuario", JSON.stringify(usuarioData));
        dispatch(action);
    };

    const cerrar_sesion = () => {
        const action = {
            type: types.logout,
            usuario: null
        };
        localStorage.removeItem("usuario");
        dispatch(action);
    };

    return (
        <Contexto.Provider value={{
            ...logeado,
            login,
            cerrar_sesion,
            getAuthHeader: () => logeado.usuario?.authHeader || null
        }}>
            {children}
        </Contexto.Provider>
    );
};

export default Provider;
