import { useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../api.js";
import "../styles/publicar.css";

const MAX_DESCRIPCION = 200;

const tipos = [
  { valor: "artesania", texto: "Artesanía", icono: "🧺" },
  { valor: "gastronomia", texto: "Gastronomía", icono: "🍯" },
  { valor: "experiencias", texto: "Experiencias", icono: "🚲" },
];

export default function PublicarEmprendimiento() {
  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState("artesania");
  const [descripcion, setDescripcion] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [contacto, setContacto] = useState("");
  const [error, setError] = useState("");
  const [publicado, setPublicado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    setPublicado(false);

    const texto = descripcion.trim();

    if (nombre.trim().length < 3) {
      setError("Escribe el nombre de tu emprendimiento (mínimo 3 caracteres).");
      return;
    }
    if (texto.length < 20) {
      setError("Cuéntanos un poco más: la descripción necesita al menos 20 caracteres.");
      return;
    }
    if (texto.length > MAX_DESCRIPCION) {
      setError(`La descripción puede tener como máximo ${MAX_DESCRIPCION} caracteres.`);
      return;
    }

    const nuevo = {
      nombre: nombre.trim(),
      tipo: tipo,
      descripcion: texto,
      icono: tipos.find((opcion) => opcion.valor === tipo).icono,
    };
    if (ubicacion.trim() !== "") nuevo.ubicacion = ubicacion.trim();
    if (contacto.trim() !== "") nuevo.contacto = contacto.trim();

    setError("");
    setEnviando(true);
    try {
      const respuesta = await fetch(`${API_URL}/emprendimientos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevo),
      });
      if (respuesta.status !== 201) {
        throw new Error(`La API respondió ${respuesta.status}`);
      }
      setNombre("");
      setTipo("artesania");
      setDescripcion("");
      setUbicacion("");
      setContacto("");
      setPublicado(true);
    } catch {
      setError("No se pudo publicar tu emprendimiento. ¿Está corriendo la API?");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="contacto-formulario publicar-negocio">
      <h1>Publica tu negocio</h1>
      <p>
        Si tienes un emprendimiento en La Araucanía, cuéntanos de él y aparecerá en la portada de
        EcoRuta.
      </p>

      <form onSubmit={enviar} noValidate>
        <div>
          <label htmlFor="negocio-nombre">Nombre del emprendimiento</label>
          <input
            id="negocio-nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="negocio-tipo">Tipo de emprendimiento</label>
          <select id="negocio-tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {tipos.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.texto}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="negocio-descripcion">Descripción</label>
          <textarea
            id="negocio-descripcion"
            rows="4"
            aria-describedby="negocio-descripcion-ayuda"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />
          <small id="negocio-descripcion-ayuda" className="publicar-ayuda">
            {descripcion.length} de {MAX_DESCRIPCION} caracteres
          </small>
        </div>

        <div>
          <label htmlFor="negocio-ubicacion">Ubicación (opcional)</label>
          <input
            id="negocio-ubicacion"
            type="text"
            placeholder="Comuna o dirección"
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="negocio-contacto">Contacto (opcional)</label>
          <input
            id="negocio-contacto"
            type="text"
            placeholder="Teléfono, Instagram o sitio web"
            value={contacto}
            onChange={(e) => setContacto(e.target.value)}
          />
        </div>

        <button type="submit" disabled={enviando}>
          {enviando ? "Publicando…" : "Publicar emprendimiento"}
        </button>

        {error && (
          <p className="estado error" role="alert">
            {error}
          </p>
        )}
        <p className="publicar-exito" role="status">
          {publicado ? "¡Listo! Tu emprendimiento quedó publicado." : ""}
        </p>
      </form>

      {publicado && (
        <p>
          <Link className="ruta-link" to="/">
            Ver mi emprendimiento en el inicio <span aria-hidden="true">→</span>
          </Link>
        </p>
      )}
    </section>
  );
}
