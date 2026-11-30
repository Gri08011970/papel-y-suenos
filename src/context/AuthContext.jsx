

import { createContext, useContext, useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "../firebase/config";
import { ADMIN_UID } from "../firebase/admin";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargandoAuth, setCargandoAuth] = useState(true);

  const esAdmin = usuario?.uid === ADMIN_UID;

  useEffect(() => {
    const cancelarSuscripcion = onAuthStateChanged(
      auth,
      (usuarioActual) => {
        setUsuario(usuarioActual);
        setCargandoAuth(false);
      },
      (error) => {
        console.error("Error de autenticación:", error);
        setUsuario(null);
        setCargandoAuth(false);
      }
    );

    return cancelarSuscripcion;
  }, []);

  const registrar = (email, password) => {
    return createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
  };

  const iniciarSesion = (email, password) => {
    return signInWithEmailAndPassword(
      auth,
      email,
      password
    );
  };

  const cerrarSesion = () => {
    return signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargandoAuth,
        esAdmin,
        registrar,
        iniciarSesion,
        cerrarSesion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error(
      "useAuth debe utilizarse dentro de AuthProvider"
    );
  }

  return contexto;
}
