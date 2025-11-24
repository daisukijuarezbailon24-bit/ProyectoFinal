
import { Link } from 'react-router-dom';
function Botones(){
return(
    <div className='contenedor'>
        <nav className='bg-blue-500 text-white p-4 flex flex-col min-h-screen gap-8 font-bold' >
        <Link to={"/"}>Inicio</Link>
        <Link to={"/sobre-nosotras"}>Sobre nosotras</Link>
        <Link to={"/proyectos"}>Proyectos</Link>
        <Link to={"/calculadora-profesional"}>Calculadora profesional</Link>
        <Link to={"/formulario-contacto"}>Formulario de contacto</Link>
        <Link to={"/comentarios"}>Enviar comentarios</Link>
        <Link to={"/inicia"}>Iniciar Secion</Link>
        </nav>
        
    </div>
)
}

export default Botones