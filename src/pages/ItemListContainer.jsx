
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import Item from "../components/Item";

function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const referencia = collection(db, "productos");
        const resultado = await getDocs(referencia);

        const datos = resultado.docs.map((documento) => ({
          ...documento.data(),
          firestoreId: documento.id,
        }));

        setProductos(datos);
      } catch (error) {
        console.error("Error al cargar productos:", error);
        setError("No se pudieron cargar los productos.");
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  if (cargando) {
    return <p role="status">Cargando productos... 🌸</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <section className="catalogo">
      <h2>🌸 Nuestros productos</h2>

      <p>Descubrí nuestra colección de papelería creativa.</p>

      <div className="lista-productos">
        {productos.map((producto) => (
          <Item key={producto.firestoreId} producto={producto} />
        ))}
      </div>
    </section>
  );
}

export default ItemListContainer;
