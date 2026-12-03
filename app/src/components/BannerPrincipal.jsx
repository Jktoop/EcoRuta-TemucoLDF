import { Link } from "react-router";
import Buscador from "./Buscador.jsx";
import Clima from "./Clima.jsx";

export default function BannerPrincipal({ titulo, subtitulo }) {
  return (
    <section className="inicio-hero" aria-labelledby="hero-titulo">
      <div className="hero-copy">
        <p className="etiqueta">DESCUBRE LA ARAUCANÍA</p>
        <h1 id="hero-titulo">{titulo}</h1>
        <p>{subtitulo}</p>
        <Link className="boton-hero" to="/rutas">
          Explorar rutas <span aria-hidden="true">→</span>
        </Link>
      </div>

      <Buscador placeholder="Ej. Conguillío" />

      <Clima />
    </section>
  );
}