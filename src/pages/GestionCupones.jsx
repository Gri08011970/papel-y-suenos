import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { FaTicketAlt, FaTrash, FaPlus } from "react-icons/fa";
import { db } from "../firebase/config";
import SEO from "../components/SEO";

export default function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState("");
  const [descuento, setDescuento] = useState("");
  const [cargando, setCargando] = useState(true);
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [errorLectura, setErrorLectura] = useState("");

  useEffect(() => {
    return onSnapshot(collection(db, "cupones"), (snapshot) => {
      setCupones(snapshot.docs.map(d => ({ ...d.data(), id: d.id })));
      setCargando(false);
      setErrorLectura("");
    }, () => {
      setErrorLectura("No se pudieron cargar los cupones.");
      setCargando(false);
    });
  }, []);

  async function crear(e) {
    e.preventDefault();
    setError("");
    setMensaje("");
    const codigoLimpio = codigo.trim().toUpperCase();
    const porcentaje = Number(descuento);
    if (!codigoLimpio || !Number.isFinite(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
      setError("Ingresá un código y un descuento mayor a 0 y hasta 100%.");
      return;
    }
    if (cupones.some(c => c.codigo === codigoLimpio)) {
      setError("Ya existe un cupón con ese código.");
      return;
    }
    setOcupado(true);
    try {
      await addDoc(collection(db, "cupones"), { codigo: codigoLimpio, descuento: porcentaje });
      setCodigo("");
      setDescuento("");
      setMensaje("¡Cupón creado correctamente!");
    } catch {
      setError("No se pudo crear el cupón. Revisá la conexión y los permisos.");
    } finally { setOcupado(false); }
  }

  async function eliminar(cupon) {
    if (!window.confirm(`¿Deseás eliminar el cupón ${cupon.codigo}?`)) return;
    setError("");
    setMensaje("");
    setOcupado(true);
    try {
      await deleteDoc(doc(db, "cupones", cupon.id));
      setMensaje("Cupón eliminado correctamente.");
    } catch {
      setError("No se pudo eliminar el cupón.");
    } finally { setOcupado(false); }
  }

  return (
    <section className="gestion-cupones">
      <SEO titulo="Gestión de cupones" descripcion="Administración de cupones de descuento." privado />
      <h2><FaTicketAlt aria-hidden="true" /> Gestión de cupones</h2>
      <p>Pequeños descuentos, grandes alegrías.</p>
      <form className="cupon-form" onSubmit={crear}>
        <h3>Crear nuevo cupón</h3>
        <label htmlFor="cupon-codigo">Código del cupón</label>
        <input id="cupon-codigo" value={codigo} onChange={e => setCodigo(e.target.value)} placeholder="BIENVENIDA10" required maxLength={40} disabled={ocupado} />
        <label htmlFor="cupon-descuento">Porcentaje de descuento (%)</label>
        <input id="cupon-descuento" type="number" min="0.01" max="100" step="0.01" value={descuento} onChange={e => setDescuento(e.target.value)} placeholder="10" required disabled={ocupado} />
        <button type="submit" disabled={ocupado || cargando || Boolean(errorLectura)}><FaPlus aria-hidden="true" /> Crear cupón</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {mensaje && <p role="status">{mensaje}</p>}
      <h3>Cupones disponibles ({cupones.length})</h3>
      {cargando && <p role="status">Cargando cupones…</p>}
      {errorLectura && <p role="alert">{errorLectura}</p>}
      {!cargando && !errorLectura && cupones.length === 0 && <p>Todavía no hay cupones. ¡Creá el primero!</p>}
      <div className="cupon-grid">
        {!errorLectura && cupones.map(cupon => (
          <article className="cupon-ticket" key={cupon.id}>
            <div className="cupon-cuerpo">
              <div className="cupon-datos"><small>PAPEL &amp; SUEÑOS</small><h4>{cupon.codigo}</h4><small>Cupón de descuento 🌸</small></div>
              <div className="cupon-porcentaje"><strong>{cupon.descuento}%</strong><small>DESCUENTO</small></div>
            </div>
            <button type="button" className="cupon-eliminar" disabled={ocupado} onClick={() => eliminar(cupon)} aria-label={`Eliminar cupón ${cupon.codigo}`}><FaTrash aria-hidden="true" /> Eliminar cupón</button>
          </article>
        ))}
      </div>
    </section>
  );
}
