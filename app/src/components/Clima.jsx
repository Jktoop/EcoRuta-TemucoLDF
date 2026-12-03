import { useEffect, useState } from "react";

const URL_CLIMA =
  "https://api.open-meteo.com/v1/forecast?latitude=-38.74&longitude=-72.59" +
  "&current=temperature_2m,wind_speed_10m,weather_code&timezone=America%2FSantiago";

function describirCielo(codigo) {
  if (codigo === 0) return "Despejado";
  if (codigo <= 3) return "Parcialmente nublado";
  if (codigo === 45 || codigo === 48) return "Niebla";
  if (codigo >= 51 && codigo <= 57) return "Llovizna";
  if (codigo >= 61 && codigo <= 67) return "Lluvia";
  if (codigo >= 71 && codigo <= 77) return "Nieve";
  if (codigo >= 80 && codigo <= 82) return "Chubascos";
  if (codigo >= 95) return "Tormenta";
  return "Sin información";
}

function avisoSegunClima(clima) {
  if (clima.temperature_2m < 8) return "Hace frío: lleva abrigo.";
  if (clima.wind_speed_10m > 40) {
    return "Viento fuerte: toma precauciones en zonas expuestas.";
  }
  return "Recuerda cuidar los senderos y llevarte tus residuos.";
}

export default function Clima() {
  const [clima, setClima] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    async function cargarClima() {
      try {
        const respuesta = await fetch(URL_CLIMA);
        if (!respuesta.ok) {
          throw new Error(`Open-Meteo respondió ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        setClima(datos.current);
      } catch {
        setError("No pudimos cargar el clima. Intenta nuevamente más tarde.");
      } finally {
        setCargando(false);
      }
    }
    cargarClima();
  }, []);

  return (
    <section className="clima" aria-labelledby="titulo-clima">
      <div className="clima-encabezado">
        <span className="clima-icono" aria-hidden="true">☀️</span>
        <div>
          <p className="clima-etiqueta">ANTES DE SALIR</p>
          <h2 id="titulo-clima" className="clima-titulo">Clima en La Araucanía</h2>
        </div>
      </div>

      <button
        type="button"
        className="btn-detalle"
        aria-expanded={abierto}
        aria-controls="detalle-clima"
        onClick={() => setAbierto(!abierto)}
      >
        {abierto ? "Ocultar detalle del clima" : "Ver detalle del clima"}
      </button>

      <div id="detalle-clima" className="detalle-clima" hidden={!abierto}>
        {cargando && (
          <p className="estado" role="status">
            Consultando el clima actual…
          </p>
        )}
        {error && (
          <p className="estado error" role="alert">
            {error}
          </p>
        )}
        {clima && (
          <>
            <div className="clima-datos">
              <p><span>Temperatura</span><strong>{clima.temperature_2m} °C</strong></p>
              <p><span>Viento</span><strong>{clima.wind_speed_10m} km/h</strong></p>
              <p><span>Cielo</span><strong>{describirCielo(clima.weather_code)}</strong></p>
            </div>
            <p className="aviso-clima">{avisoSegunClima(clima)}</p>
            <p className="clima-fuente">
              Datos actuales de <a href="https://open-meteo.com/">Open-Meteo</a>
            </p>
          </>
        )}
      </div>
    </section>
  );
}