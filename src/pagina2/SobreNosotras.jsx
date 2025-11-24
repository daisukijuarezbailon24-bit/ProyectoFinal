
import Miembro_samira from "./miembros/miembro_samira";
import Miembro_arianna from "./miembros/miembro_ariana";
import Miembro_daisuki from "./miembros/miembro_daisuki";
import Miembro_abigail from "./miembros/miembro_abigail";


function SobreNosotras() {
  return (
    <div className="w-full flex flex-col items-center mt-10 gap-6">
      <div className="bg-gray-100 p-6 rounded-lg w-1/2 max-w-md text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 drop-shadow-lg font-serif">
          Miembros del equipo
        </h1>
      </div>
      
      <div className="flex flex-wrap justify-center gap-6">
        <Miembro_samira />
        <Miembro_arianna />
        <Miembro_daisuki />
        <Miembro_abigail />
      </div>
      
    </div>
  );
}

export default SobreNosotras