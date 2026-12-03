import { formatearPrecio } from "../formato.js";
import "../styles/precios.css";

export default function PrecioRuta({ precioClp }) {
  if (precioClp == null) return null;

  return (
    <section className="precio" aria-labelledby="titulo-precio">
      <h2 id="titulo-precio">Precio</h2>
      <p className="precio-valor">{formatearPrecio(precioClp)}</p>
      <p className="precio-nota">
        Valor referencial por persona, en pesos chilenos. Confírmalo antes de salir.
      </p>
    </section>
  );
}
