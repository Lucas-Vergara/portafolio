// La escena 3D va en su propio archivo para cargar Three.js aparte, después del texto.
import { Particulas3D } from "@lucas-vergara/estilos/3d";

export default function Escena() {
  return <Particulas3D etiqueta="Nube de partículas que cambia de forma" />;
}
