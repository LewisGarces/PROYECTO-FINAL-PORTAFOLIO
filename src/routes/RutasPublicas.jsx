import React from "react";
import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import Contexto from "../context/Contexto";
const RutasPublicas = ({children}) => {
    const { usuario } = useContext(Contexto);
    const location = useLocation();
    if (usuario) {
        const from = location.state?.from?.pathname || "/inicio";
        return <Navigate to={from} replace />;
    }
    return children;
}
export default RutasPublicas;