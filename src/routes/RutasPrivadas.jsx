import React from "react";
import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import Contexto from "../context/Contexto";
const RutasPrivadas = ({children}) => {
    const { usuario } = useContext(Contexto);
    const location = useLocation();
    if (!usuario) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }
    return children;
}
export default RutasPrivadas;