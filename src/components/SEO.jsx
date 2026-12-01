import { Helmet } from "react-helmet-async";

function SEO({ titulo, descripcion, privado = false }) {
  return (
    <Helmet>
      <title>{titulo} | Papel & Sueños</title>

      <meta name="description" content={descripcion} />

      <meta
        name="robots"
        content={privado ? "noindex, nofollow" : "index, follow"}
      />
    </Helmet>
  );
}

export default SEO;