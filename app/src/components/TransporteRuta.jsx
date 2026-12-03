import { sePuedeSinAuto } from "../formato.js";
import "../styles/transporte.css";

const iconos = {
  bus: "🚌",
  colectivo: "🚕",
  auto: "🚗",
  bicicleta: "🚲",
  "a pie": "🚶",
};

export default function TransporteRuta({ transporte }) {
  if (!transporte || transporte.length === 0) return null;

  const sinAuto = sePuedeSinAuto({ transporte });

  return (
    <section className="transporte" aria-labelledby="titulo-transporte">
      <h2 id="titulo-transporte">Cómo llegar</h2>
      <p className="transporte-aviso">
        {sinAuto
          ? "Hay opciones para llegar sin vehículo propio."
          : "Esta ruta se hace en vehículo propio."}
      </p>
      <ul className="transporte-lista">
        {transporte.map((opcion) => (
          <li className="transporte-medio" key={opcion.medio}>
            <span className="transporte-icono" aria-hidden="true">
              {iconos[opcion.medio]}
            </span>
            <div>
              <p className="transporte-nombre">{opcion.medio}</p>
              <p className="transporte-detalle">{opcion.detalle}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="transporte-nota">
        Horarios y tiempos son referenciales. Confírmalos antes de salir.
      </p>
    </section>
  );
}
