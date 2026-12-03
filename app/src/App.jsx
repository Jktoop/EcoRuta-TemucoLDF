import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router";
import Encabezado from "./components/Encabezado.jsx";
import PiePagina from "./components/PiePagina.jsx";
import Inicio from "./pages/Inicio.jsx";
import Catalogo from "./pages/Catalogo.jsx";
import DetalleRuta from "./pages/DetalleRuta.jsx";
import Contacto from "./pages/Contacto.jsx";
import PublicarEmprendimiento from "./pages/PublicarEmprendimiento.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";
import AvisoPublicacion from "./components/AvisoPublicacion.jsx";
import "./styles/accesibilidad.css";

function tituloDePagina(ruta) {
  if (ruta === "/") return "Inicio";
  if (ruta === "/rutas") return "Catálogo de rutas";
  if (ruta.startsWith("/rutas/")) return "Detalle de ruta";
  if (ruta === "/contacto") return "Contacto";
  if (ruta === "/negocios/nuevo") return "Publica tu negocio";
  return "Página no encontrada";
}

export default function App() {
  const { pathname } = useLocation();
  const principal = useRef(null);
  const titulo = tituloDePagina(pathname);

  useEffect(() => {
    document.title = `${titulo} · EcoRuta Temuco`;
  }, [titulo]);

  function saltarAlContenido() {
    principal.current.focus();
  }

  return (
    <>
      <button type="button" className="saltar-contenido" onClick={saltarAlContenido}>
        Saltar al contenido
      </button>
      <Encabezado />
      <main id="contenido" className="contenido" ref={principal} tabIndex={-1}>
        <p className="visualmente-oculto" role="status">
          {titulo}
        </p>
        <AvisoPublicacion />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/rutas" element={<Catalogo />} />
          <Route path="/rutas/:id" element={<DetalleRuta />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/negocios/nuevo" element={<PublicarEmprendimiento />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <PiePagina />
    </>
  );
}
