
import { useState } from "react";

const valoresIniciales = {
  nombre: "",
  descripcion: "",
  precio: "",
  categoria: "",
  imagen: "",
  stock: "",
  oferta: false,
};

const categorias = [
  "Cuadernos",
  "Agendas",
  "Escritura",
  "Accesorios",
  "Papelería",
];

function FormularioProducto({
  producto,
  onGuardar,
  onCancelar,
}) {
  
const [datos, setDatos] = useState(() =>
  producto
    ? {
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        precio: producto.precio,
        categoria: producto.categoria,
        imagen: producto.imagen,
        stock: producto.stock,
        oferta: producto.oferta === true,
      }
    : { ...valoresIniciales }
);

const [error, setError] = useState("");
const [guardando, setGuardando] = useState(false);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setDatos((anteriores) => ({
      ...anteriores,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !datos.nombre.trim() ||
      !datos.descripcion.trim() ||
      !datos.categoria ||
      !datos.imagen.trim()
    ) {
      setError("Completá todos los campos.");
      return;
    }

    const precio = Number(datos.precio);
    const stock = Number(datos.stock);

    if (
      datos.precio === "" ||
      !Number.isFinite(precio) ||
      precio <= 0
    ) {
      setError("El precio debe ser mayor que cero.");
      return;
    }

    if (
      datos.stock === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setError("El stock debe ser un número entero mayor o igual a cero.");
      return;
    }

    const imagen = datos.imagen.trim();

    if (
      !imagen.startsWith("/productos/") &&
      !/^https:\/\/[^\s]+$/i.test(imagen)
    ) {
      setError("Ingresá una ruta de productos o una URL HTTPS válida.");
      return;
    }

    setGuardando(true);

    try {
      await onGuardar({
        nombre: datos.nombre.trim(),
        descripcion: datos.descripcion.trim(),
        precio,
        categoria: datos.categoria,
        imagen,
        stock,
        oferta: datos.oferta,
      });
    } catch (error) {
      console.error(error);

      if (error.code === "permission-denied") {
        setError("No tenés permisos para realizar esta operación.");
      } else {
        setError("No se pudo guardar el producto. Intentá nuevamente.");
      }
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="formulario-producto">

      <h2>
        {producto
          ? "✏️ Editar producto"
          : "🌸 Nuevo producto"}
      </h2>

      <p>Completá los datos del producto.</p>

      <form
        onSubmit={handleSubmit}
        className="auth-formulario"
      >

        <label htmlFor="producto-nombre">
          Nombre del producto
        </label>

        <input
          id="producto-nombre"
          name="nombre"
          type="text"
          value={datos.nombre}
          onChange={handleChange}
          maxLength={100}
          required
        />

        <label htmlFor="producto-descripcion">
          Descripción
        </label>

        <textarea
          id="producto-descripcion"
          name="descripcion"
          value={datos.descripcion}
          onChange={handleChange}
          rows={4}
          maxLength={500}
          required
        />

        <div className="formulario-fila">

          <div>
            <label htmlFor="producto-precio">
              Precio ($)
            </label>

            <input
              id="producto-precio"
              name="precio"
              type="number"
              min="0.01"
              step="0.01"
              value={datos.precio}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="producto-stock">
              Stock disponible
            </label>

            <input
              id="producto-stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              value={datos.stock}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <label htmlFor="producto-categoria">
          Categoría
        </label>

        <select
          id="producto-categoria"
          name="categoria"
          value={datos.categoria}
          onChange={handleChange}
          required
        >
          <option value="">
            Seleccioná una categoría
          </option>

          {categorias.map((categoria) => (
            <option
              key={categoria}
              value={categoria}
            >
              {categoria}
            </option>
          ))}
        </select>

        <label htmlFor="producto-imagen">
          Ruta o URL de la imagen
        </label>

        <input
          id="producto-imagen"
          name="imagen"
          type="text"
          placeholder="/productos/cuaderno.jpg"
          value={datos.imagen}
          onChange={handleChange}
          required
        />

        {datos.imagen && (
          <div className="producto-vista-previa">
            <p>Vista previa de la imagen</p>

            <img
              key={datos.imagen}
              src={datos.imagen}
              alt="Vista previa del producto"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        )}

        <label htmlFor="producto-oferta" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <input id="producto-oferta" name="oferta" type="checkbox" checked={datos.oferta} onChange={handleChange} style={{ width: "auto" }} />
          Mostrar en ofertas especiales
        </label>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <div className="formulario-acciones">

          <button
            type="button"
            className="boton-cancelar"
            onClick={onCancelar}
            disabled={guardando}
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={guardando}
          >
            {guardando
              ? "Guardando..."
              : producto
              ? "Guardar cambios"
              : "Guardar producto"}
          </button>

        </div>

      </form>
    </section>
  );
}

export default FormularioProducto;
