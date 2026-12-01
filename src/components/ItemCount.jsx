import { useState, useContext } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CarritoContexto";

function ItemCount({ producto, inicial = 1, compraDirecta = false }) {
  const { carrito, addToCart } = useContext(CartContext);
  const [cantidad, setCantidad] = useState(inicial);
  const id = String(producto.firestoreId ?? producto.id);
  const enCarrito = carrito.find((item) => String(item.id) === id)?.cantidad ?? 0;
  const disponible = Math.max(0, Number(producto.stock) - enCarrito);
  const seleccion = Math.min(compraDirecta ? 1 : cantidad, disponible);
  const agregarAlCarrito = () => {
    if (seleccion <= 0) return;
    if (window.confirm(`🌸 ¿Deseás agregar ${seleccion} unidad(es) de ${producto.nombre} al carrito?`)) {
      addToCart({ ...producto, id }, seleccion);
      setCantidad(inicial);
    }
  };
  return (
    <div className="selector-compra">
      {!compraDirecta && (
        <div className="item-count">
          <button type="button" aria-label={`Disminuir cantidad de ${producto.nombre}`} onClick={() => setCantidad(Math.max(1, seleccion - 1))} disabled={seleccion <= 1}>−</button>
          <span>{seleccion}</span>
          <button type="button" aria-label={`Aumentar cantidad de ${producto.nombre}`} onClick={() => setCantidad(seleccion + 1)} disabled={seleccion >= disponible}>+</button>
        </div>
      )}
      <button type="button" className="boton-agregar" onClick={agregarAlCarrito} disabled={seleccion <= 0}>
        <FaShoppingCart aria-hidden="true" /> {disponible > 0 ? "Agregar al carrito" : Number(producto.stock) <= 0 ? "Sin stock" : "Stock máximo en carrito"}
      </button>
    </div>
  );
}
export default ItemCount;
