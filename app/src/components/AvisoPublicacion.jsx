import { EN_PUBLICACION } from "../api.js";

export default function AvisoPublicacion() {
  if (!EN_PUBLICACION) return null;

  return (
    <p className="aviso-publicacion" role="note">
      ¡Hola! Estás en la vista previa de EcoRuta Temuco. Ya puedes revisar el
      clima y la calidad del aire en tiempo real; por ahora, el catálogo de
      rutas, negocios locales y reseñas está disponible solo en la versión
      completa y pronto se habilitará aquí.
    </p>
  );
}