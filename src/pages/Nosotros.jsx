
import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { Container, Row, Col } from "react-bootstrap";
import { FaLaptopCode, FaBookOpen, FaHeart } from "react-icons/fa";
import { db } from "../firebase/config";
import SEO from "../components/SEO";

const iconos = [FaLaptopCode, FaBookOpen, FaHeart];

function Nosotros() {
  const [equipo, setEquipo] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const obtenerEquipo = async () => {
      try {
        const consulta = query(
          collection(db, "equipo"),
          orderBy("orden", "asc")
        );

        const resultado = await getDocs(consulta);

        const integrantes = resultado.docs.map((documento) => ({
          ...documento.data(),
          id: documento.id,
        }));

        setEquipo(integrantes);
      } catch (error) {
        console.error("Error al obtener el equipo:", error);
        setError("No pudimos cargar nuestro equipo. Intentá nuevamente más tarde.");
      } finally {
        setCargando(false);
      }
    };

    obtenerEquipo();
  }, []);

  return (
    <section className="nosotros">
      <SEO
        titulo="Nosotros"
        descripcion="Conocé al equipo de Papel & Sueños y nuestra pasión por la papelería creativa."
      />

      <div className="nosotros-presentacion">
        <span className="nosotros-flor">🌸</span>

        <h1>Detrás de Papel & Sueños</h1>

        <h2>Imaginamos, creamos y soñamos.</h2>

        <p>
          Papel & Sueños nace de la pasión por la creatividad,
          los pequeños detalles y la magia de transformar
          una hoja en blanco en algo especial.
        </p>

        <p>
          Queremos acompañarte en cada idea, cada proyecto
          y cada nuevo comienzo.
        </p>
      </div>

      <h2 className="nosotros-titulo">Nuestro equipo</h2>

      <p className="nosotros-subtitulo">
        Tres miradas, una misma pasión por la creatividad.
      </p>

      {cargando && (
        <p role="status">Cargando nuestro equipo...</p>
      )}

      {error && <p role="alert">{error}</p>}

      {!cargando && !error && equipo.length === 0 && (
        <p>No hay integrantes disponibles.</p>
      )}

      {!cargando && !error && (
        <Container>
          <Row className="g-4 justify-content-center">
            {equipo.map((persona) => {
              const Icono = iconos[persona.orden - 1] || FaHeart;

              return (
                <Col
                  key={persona.id}
                  xs={12}
                  sm={6}
                  lg={4}
                  className="d-flex"
                >
                  <article className="nosotros-tarjeta">
                    <div
                      className={`nosotros-avatar avatar-${persona.orden}`}
                    >
                      <Icono aria-hidden="true" />
                    </div>

                    <h3>{persona.nombre}</h3>

                    <span className="nosotros-rol">
                      {persona.rol}
                    </span>

                    <p>{persona.descripcion}</p>

                    <div className="nosotros-firma">
                      🌸 Papel & Sueños
                    </div>
                  </article>
                </Col>
              );
            })}
          </Row>
        </Container>
      )}

      <p className="nosotros-cierre">
        Gracias por ser parte de nuestros sueños. ♡
      </p>
    </section>
  );
}

export default Nosotros;
