import SEO from "../components/SEO";
import { useEffect, useState } from "react";

import FormularioProducto from "../components/FormularioProducto";

import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../firebase/productos";

function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  const [productoEditar, setProductoEditar] =
    useState(null);

  const [productoEliminar, setProductoEliminar] =
    useState(null);

  const [eliminando, setEliminando] = useState(false);

  useEffect(() => {
    let activo = true;

    obtenerProductos()
      .then((datos) => {
        if (activo) setProductos(datos);
      })
      .catch((error) => {
        console.error(error);

        if (activo) {
          setError("No se pudieron cargar los productos.");
        }
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const abrirNuevo = () => {
    setProductoEditar(null);
    setMensaje("");
    setMostrarFormulario(true);
  };

  const abrirEdicion = (producto) => {
    setProductoEditar(producto);
    setMensaje("");
    setMostrarFormulario(true);
  };

  const cerrarFormulario = () => {
    setMostrarFormulario(false);
    setProductoEditar(null);
  };

  const guardarProducto = async (datos) => {
    setMensaje("");

    if (productoEditar) {
      await actualizarProducto(productoEditar.id, datos);

      setProductos((anteriores) =>
        anteriores.map((producto) =>
          producto.id === productoEditar.id
            ? { ...producto, ...datos }
            : producto
        )
      );

      setMensaje("Producto actualizado correctamente.");
    } else {
      const id = await crearProducto(datos);

      setProductos((anteriores) => [
        ...anteriores,
        { ...datos, id },
      ]);

      setMensaje("Producto creado correctamente.");
    }

    cerrarFormulario();
  };

  const confirmarEliminar = async () => {
    if (!productoEliminar || eliminando) return;

    setEliminando(true);
    setError("");
    setMensaje("");

    try {
      await eliminarProducto(productoEliminar.id);

      setProductos((anteriores) =>
        anteriores.filter(
          (producto) => producto.id !== productoEliminar.id
        )
      );

      setMensaje("Producto eliminado correctamente.");
      setProductoEliminar(null);
    } catch (error) {
      console.error(error);

      setError(
        error.code === "permission-denied"
          ? "No tenés permisos para eliminar productos."
          : "No se pudo eliminar el producto."
      );

      setProductoEliminar(null);
    } finally {
      setEliminando(false);
    }
  };

  const productosFiltrados = productos.filter((producto) => {
    const texto = busqueda.trim().toLowerCase();

    return (
      producto.nombre.toLowerCase().includes(texto) ||
      producto.categoria.toLowerCase().includes(texto)
    );
  });

  const totalStock = productos.reduce(
    (total, producto) => total + Number(producto.stock),
    0
  );

  const totalCategorias = new Set(
    productos.map((producto) => producto.categoria)
  ).size;

  if (cargando) {
    return (
      <div className="admin-cargando" role="status">
        <SEO titulo="Administración" descripcion="Gestioná el catálogo de Papel & Sueños." privado />
        <div className="admin-spinner" />
        <p>Cargando productos... 🌸</p>
      </div>
    );
  }

  return (
    <section className="admin-contenedor">
      <SEO
        titulo="Administración"
        descripcion="Gestioná el catálogo de Papel & Sueños."
        privado
      />

      <header className="admin-encabezado">
        <h2>⚙️ Administración</h2>
        <p>Gestioná el catálogo de Papel & Sueños.</p>
      </header>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      {mensaje && (
        <p className="admin-exito" role="status">
          ✓ {mensaje}
        </p>
      )}

      {mostrarFormulario ? (
        <FormularioProducto
          key={productoEditar?.id ?? "nuevo"}
          producto={productoEditar}
          onGuardar={guardarProducto}
          onCancelar={cerrarFormulario}
        />
      ) : (
        <>

          <div className="admin-estadisticas">

            <div className="admin-indicador">
              <span aria-hidden="true">📚</span>
              <strong>{productos.length}</strong>
              <p>Productos</p>
            </div>

            <div className="admin-indicador">
              <span aria-hidden="true">🌸</span>
              <strong>{totalCategorias}</strong>
              <p>Categorías</p>
            </div>

            <div className="admin-indicador">
              <span aria-hidden="true">📦</span>
              <strong>{totalStock}</strong>
              <p>Unidades en stock</p>
            </div>

          </div>

          <div className="admin-herramientas">

            <h3>Listado de productos</h3>

            <button
              type="button"
              onClick={abrirNuevo}
              className="admin-nuevo"
            >
              ＋ Nuevo producto
            </button>

          </div>

          <input
            className="admin-buscador"
            type="search"
            placeholder="🔍 Buscar por nombre o categoría..."
            aria-label="Buscar productos"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="admin-tabla-contenedor">

            <table className="admin-tabla">

              <thead>
                <tr>
                  <th scope="col">Imagen</th>
                  <th scope="col">Producto</th>
                  <th scope="col">Categoría</th>
                  <th scope="col">Precio</th>
                  <th scope="col">Stock</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>

              <tbody>

                {productosFiltrados.map((producto) => (
                  <tr key={producto.id}>

                    <td>
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="admin-imagen"
                      />
                    </td>

                    <td>{producto.nombre}</td>

                    <td>{producto.categoria}</td>

                    <td>
                      ${producto.precio.toLocaleString("es-AR")}
                    </td>

                    <td>{producto.stock}</td>

                    <td>
                      <div className="admin-acciones">

                        <button
                          type="button"
                          className="admin-editar"
                          onClick={() => abrirEdicion(producto)}
                          aria-label={`Editar ${producto.nombre}`}
                        >
                          ✏️ Editar
                        </button>

                        <button
                          type="button"
                          className="admin-eliminar"
                          onClick={() =>
                            setProductoEliminar(producto)
                          }
                          aria-label={`Eliminar ${producto.nombre}`}
                        >
                          🗑️ Eliminar
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {productosFiltrados.length === 0 && (
                  <tr>
                    <td colSpan={6}>
                      No se encontraron productos.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </>
      )}

      {productoEliminar && (
        <div className="admin-modal-fondo">

          <div
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-eliminar"
            aria-describedby="descripcion-eliminar"
          >

            <span className="auth-icono" aria-hidden="true">
              🗑️
            </span>

            <h3 id="titulo-eliminar">
              Eliminar producto
            </h3>

            <p>¿Deseás eliminar el siguiente producto?</p>

            <strong>{productoEliminar.nombre}</strong>

            <p id="descripcion-eliminar">Esta acción no se puede deshacer.</p>

            <div className="admin-modal-acciones">

              <button
                type="button"
                onClick={() => setProductoEliminar(null)}
                disabled={eliminando}
                autoFocus
              >
                Cancelar
              </button>

              <button
                type="button"
                className="admin-eliminar"
                onClick={confirmarEliminar}
                disabled={eliminando}
              >
                {eliminando ? "Eliminando..." : "Sí, eliminar"}
              </button>

            </div>

          </div>

        </div>
      )}

    </section>
  );
}

export default AdminProductos;

