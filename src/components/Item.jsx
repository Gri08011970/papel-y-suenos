import { Link } from "react-router-dom";

import ItemCount from "./ItemCount";
import styled from "styled-components";

const EtiquetaOferta = styled.span`
  align-self: flex-start;
  background: #dce6d5;
  color: #354c30;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 600;
`;

function Item({ producto }) {
  return (
    <article className="tarjeta-producto">
      <div className="producto-imagen">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>

      <div className="producto-info">
        <span className="producto-categoria">{producto.categoria}</span>

        {producto.oferta === true && <EtiquetaOferta>🌸 Oferta</EtiquetaOferta>}
        <h3>{producto.nombre}</h3>

        <p>{producto.descripcion}</p>

        <strong className="producto-precio">
          ${producto.precio.toLocaleString("es-AR")}
        </strong>

        <ItemCount producto={producto} compraDirecta />

        <Link to={`/producto/${producto.firestoreId ?? producto.id}`} className="producto-boton">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}

export default Item;
