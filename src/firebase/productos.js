
import {
  collection,
  getDocs,
  getDoc,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "./config";

const coleccionProductos = collection(db, "productos");

// CONSULTAR TODOS LOS PRODUCTOS
export async function obtenerProductos() {
  const resultado = await getDocs(coleccionProductos);

  return resultado.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
}

// CONSULTAR UN PRODUCTO
export async function obtenerProducto(id) {
  const referencia = doc(db, "productos", String(id));
  const resultado = await getDoc(referencia);

  if (!resultado.exists()) {
    return null;
  }

  return {
    ...resultado.data(),
    id: resultado.id,
  };
}

// CREAR PRODUCTO
export async function crearProducto(datos) {
  const referencia = doc(coleccionProductos);

  await setDoc(referencia, {
    ...datos,
    id: referencia.id,
  });

  return referencia.id;
}

// ACTUALIZAR PRODUCTO
export async function actualizarProducto(id, datos) {
  const referencia = doc(db, "productos", String(id));

  await updateDoc(referencia, datos);
}

// ELIMINAR PRODUCTO
export async function eliminarProducto(id) {
  const referencia = doc(db, "productos", String(id));

  await deleteDoc(referencia);
}
