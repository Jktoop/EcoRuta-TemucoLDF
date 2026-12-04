import { formatearDuracion } from "../formato.js";
import "../styles/actividad.css";

const ayudaDificultad = {
  baja: "Apta para casi todas las personas. No necesitas experiencia previa.",
  media: "Requiere algo de condición física y calzado adecuado para caminar.",
  alta: "Requiere buena condición física y experiencia, o ir con un guía.",
};

export default function DatosActividad({ ruta }) {
  const { duracionHoras, dificultad, distanciaKm, accesible } = ruta;
  const tieneDatos =
    duracionHoras != null || dificultad || distanciaKm != null || typeof accesible === "boolean";

  if (!tieneDatos) return null;

  return (
    <section className="actividad" aria-labelledby="titulo-actividad">
      <h2 id="titulo-actividad">Duración y dificultad</h2>
      <dl className="actividad-datos">
        {duracionHoras != null && (
          <div className="actividad-dato">
            <dt>Duración estimada</dt>
            <dd>{formatearDuracion(duracionHoras)}</dd>
          </div>
        )}
        {dificultad && (
          <div className="actividad-dato">
            <dt>Dificultad</dt>
            <dd className="actividad-dificultad">{dificultad}</dd>
          </div>
        )}
        {distanciaKm != null && (
          <div className="actividad-dato">
            <dt>Distancia</dt>
            <dd>{distanciaKm} km</dd>
          </div>
        )}
        {typeof accesible === "boolean" && (
          <div className="actividad-dato">
            <dt>Accesibilidad</dt>
            <dd>{accesible ? "Accesible" : "No accesible"}</dd>
          </div>
        )}
      </dl>
      {dificultad && <p className="actividad-ayuda">{ayudaDificultad[dificultad]}</p>}
    </section>
  );
}
