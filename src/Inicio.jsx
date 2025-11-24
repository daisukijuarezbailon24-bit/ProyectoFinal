import Nombre from "./pagina1/Nombre";
import Botones from "./pagina1/Botones";
import Contenido from "./pagina1/Contenido1";
import { Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
function Inicio() {
  return(
  <div className="flex flex-col p-4 bg-blue-100">
  <div className="mb-4 "> 
    <Nombre />
  </div>

  <div className="flex flex-1">
    <div className="w-1/4"> 
      <Botones />
    </div>

    <div className="w-3/4 p-4 bg-blu"> 
      <Contenido />
    </div>
  </div>
</div>
  )

}

export default Inicio
