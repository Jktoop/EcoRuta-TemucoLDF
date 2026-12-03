// (precio, duración, transporte).

export function formatearPrecio(precioClp) {
  if (precioClp === 0) return "Gratis";
  return `$${precioClp.toLocaleString("es-CL")}`;
}

export function formatearDuracion(horas) {
  if (horas < 1) return `${Math.round(horas * 60)} min`;
  const enteras = Math.floor(horas);
  const minutos = Math.round((horas - enteras) * 60);
  return minutos === 0 ? `${enteras} h` : `${enteras} h ${minutos} min`;
}

// Una ruta se puede hacer sin vehículo propio si tiene algún medio distinto de "auto".
export function sePuedeSinAuto(ruta) {
  return Array.isArray(ruta.transporte) && ruta.transporte.some((t) => t.medio !== "auto");
}
