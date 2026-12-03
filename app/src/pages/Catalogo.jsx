import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import ListaRutas from "../components/ListaRutas.jsx";
import { API_URL } from "../api.js";
import { sePuedeSinAuto } from "../formato.js";

const categorias = ["todas", "trekking", "aventura", "cultural", "gastronomia", "naturaleza", "parque"];

const dificultades = [
  { valor: "todas", texto: "Todas" },
  { valor: "baja", texto: "Baja" },
  { valor: "media", texto: "Media" },
  { valor: "alta", texto: "Alta" },
];

const ordenes = [
  { valor: "sugerido", texto: "Orden sugerido" },
  { valor: "nombre", texto: "Nombre (A-Z)" },
  { valor: "precio", texto: "Precio: menor a mayor" },
  { valor: "duracion", texto: "Duración: menor a mayor" },
];

function ordenarRutas(lista, orden) {
  const copia = [...lista];
  if (orden === "nombre") {
    copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  } else if (orden === "precio") {
    copia.sort((a, b) => (a.precioClp ?? 0) - (b.precioClp ?? 0));
  } else if (orden === "duracion") {
    copia.sort((a, b) => (a.duracionHoras ?? 0) - (b.duracionHoras ?? 0));
  }
  return copia;
}

export default function Catalogo() {
  const [parametros] = useSearchParams();
  const [busqueda, setBusqueda] = useState(parametros.get("q") || "");
  const [categoria, setCategoria] = useState("todas");
  const [dificultad, setDificultad] = useState("todas");
  const [soloGratis, setSoloGratis] = useState(false);
  const [sinVehiculo, setSinVehiculo] = useState(false);
  const [orden, setOrden] = useState("sugerido");
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarRutas() {
      try {
        const respuesta = await fetch(`${API_URL}/rutas`);
        if (!respuesta.ok) {
          throw new Error(`La API respondió ${respuesta.status}`);
        }
        setRutas(await respuesta.json());
      } catch {
        setError("No se pudieron cargar las rutas. ¿Está corriendo la API?");
      } finally {
        setCargando(false);
      }
    }
    cargarRutas();
  }, []);

  const texto = busqueda.trim().toLocaleLowerCase("es");
  const filtradas = rutas.filter(
    (ruta) =>
      (categoria === "todas" || ruta.categoria === categoria) &&
      (dificultad === "todas" || ruta.dificultad === dificultad) &&
      (!soloGratis || ruta.precioClp === 0) &&
      (!sinVehiculo || sePuedeSinAuto(ruta)) &&
      `${ruta.nombre} ${ruta.descripcion}`.toLocaleLowerCase("es").includes(texto)
  );
  const visibles = ordenarRutas(filtradas, orden);

  const hayFiltros =
    texto !== "" || categoria !== "todas" || dificultad !== "todas" || soloGratis || sinVehiculo;

  function limpiarFiltros() {
    setBusqueda("");
    setCategoria("todas");
    setDificultad("todas");
    setSoloGratis(false);
    setSinVehiculo(false);
    setOrden("sugerido");
  }

  return (
    <section className="catalogo-contenido">
      <section className="catalogo-intro">
        <p className="etiqueta">PLANIFICA TU RECORRIDO</p>
        <h1>Catálogo de rutas</h1>
        <p>Encuentra tu próximo destino y conoce qué hace especial cada lugar.</p>
        <form className="filtro-rutas" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            aria-label="Buscar una ruta"
            placeholder="Buscar una ruta…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </form>
        <div className="filtros" role="group" aria-label="Filtrar por categoría">
          {categorias.map((opcion) => (
            <button
              key={opcion}
              type="button"
              aria-pressed={categoria === opcion}
              onClick={() => setCategoria(opcion)}
            >
              {opcion}
            </button>
          ))}
        </div>

        <div className="filtros-extra" role="group" aria-label="Más filtros y orden">
          <div className="campo-filtro">
            <label htmlFor="filtro-dificultad">Dificultad</label>
            <select
              id="filtro-dificultad"
              value={dificultad}
              onChange={(e) => setDificultad(e.target.value)}
            >
              {dificultades.map((opcion) => (
                <option key={opcion.valor} value={opcion.valor}>
                  {opcion.texto}
                </option>
              ))}
            </select>
          </div>

          <div className="campo-filtro">
            <label htmlFor="orden-rutas">Ordenar por</label>
            <select id="orden-rutas" value={orden} onChange={(e) => setOrden(e.target.value)}>
              {ordenes.map((opcion) => (
                <option key={opcion.valor} value={opcion.valor}>
                  {opcion.texto}
                </option>
              ))}
            </select>
          </div>

          <label className="casilla-filtro">
            <input
              type="checkbox"
              checked={soloGratis}
              onChange={(e) => setSoloGratis(e.target.checked)}
            />
            Solo gratis
          </label>

          <label className="casilla-filtro">
            <input
              type="checkbox"
              checked={sinVehiculo}
              onChange={(e) => setSinVehiculo(e.target.checked)}
            />
            Se llega sin auto
          </label>

          {hayFiltros && (
            <button type="button" className="limpiar-filtros" onClick={limpiarFiltros}>
              Limpiar filtros
            </button>
          )}
        </div>

        {!cargando && !error && (
          <p className="resumen-filtros" aria-live="polite">
            Mostrando {visibles.length} de {rutas.length} rutas
          </p>
        )}
      </section>

      {cargando && (
        <p className="estado" role="status">
          Cargando rutas…
        </p>
      )}
      {error && (
        <p className="estado error" role="alert">
          {error}
        </p>
      )}

      {!cargando && !error && <ListaRutas rutas={visibles} />}
      {!cargando && !error && visibles.length === 0 && (
        <p className="sin-resultados">
          No encontramos rutas con esa búsqueda. Prueba con otro nombre, lugar o filtro.
        </p>
      )}
    </section>
  );
}
