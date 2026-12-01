
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import RutaProtegida from "./components/RutaProtegida";
import RutaAdmin from "./components/RutaAdmin";

import Home from "./pages/Home";
import ItemListContainer from "./pages/ItemListContainer";
import DetalleProducto from "./pages/DetalleProducto";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Perfil from "./pages/Perfil";
import AdminProductos from "./pages/AdminProductos";
import GestionCupones from "./pages/GestionCupones";
import Nosotros from "./pages/Nosotros";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route
          path="productos"
          element={<ItemListContainer />}
        />

        <Route
          path="producto/:id"
          element={<DetalleProducto />}
        />

        <Route
          path="nosotros"
          element={<Nosotros />}
        />

        <Route
          path="carrito"
          element={<Carrito />}
        />

        <Route
          path="login"
          element={<Login />}
        />

        <Route
          path="registro"
          element={<Registro />}
        />

        <Route
          path="perfil"
          element={
            <RutaProtegida>
              <Perfil />
            </RutaProtegida>
          }
        />

        <Route
          path="admin"
          element={
            <RutaAdmin>
              <AdminProductos />
            </RutaAdmin>
          }
        />

        <Route
          path="admin/cupones"
          element={
            <RutaAdmin>
              <GestionCupones />
            </RutaAdmin>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
