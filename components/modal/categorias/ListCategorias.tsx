import { CategoriaInterface } from "@/interfaces/CategoriaInterface";
import { useAdmin } from "../../../context/AdminContext";
import EditarCategoria from "./EditarCategoria";
import EliminarCategoria from "./EliminarCategoria";
import { VerCategoria } from "./VerCategoria";
import { EditAndDeleteButtons } from "../../buttons/EditAndDeleteButtons";
import { parseToLocalTime } from "../../../logic/parseToLocalTime";
import { Dispatch, SetStateAction } from "react";

export default function ListCategorias({ categorias, setCategorias }: { categorias: CategoriaInterface[], setCategorias: Dispatch<SetStateAction<CategoriaInterface[]>> }) {
  const { openModal, setModalContent } = useAdmin();
  const handeEditarCategoria = (categoria: CategoriaInterface) => {
    setModalContent(<EditarCategoria categoria={categoria} setCategorias={setCategorias} />);
    openModal();
  };
  const handleEliminarCategoria = (id: number) => {
    setModalContent(<EliminarCategoria id={id} />);
    openModal();
  };
  const handleVerCategoria = (categoria: CategoriaInterface) => {
    setModalContent(<VerCategoria categoria={categoria} />)
    openModal()
  }

  return (
    <div className="w-full space-y-3 bg-white-main">
      {categorias.map((categoria: CategoriaInterface, index: number) => (
        <div 
          className={`w-full min-h-12 ${index % 2 === 0 ? 'bg-gray-200' : '' } hover:bg-gray-300 hover:font-bold transition-all duration-300 max-lg:flex max-lg:p-8 rounded-xl max-lg:mx-auto max-lg:bg-white-100/70 max-lg:shadow-lg max-lg:shadow-gray-400 max-lg:flex-col gap-5  lg:grid lg:grid-cols-12 text-black-main lg:text-black-700`} 
          key={categoria.id}
        >
          <div className="w-full lg:col-span-1 flex max-lg:flex-col lg:items-center text-sm justify-center">
            <p className='lg:hidden font-bold'>Código: </p>
            <p className="w-fit line-clamp-1 truncate lg:text-center text-sm">{categoria.id}</p>
          </div>
          <div className="w-full lg:col-span-3 flex max-lg:flex-col lg:items-center text-sm justify-center line-clamp-1 truncate relative">
            <p className='lg:hidden font-bold'>Nombre: </p>
            <p className="w-fit line-clamp-1 truncate lg:text-center ">{categoria.nombre}</p>
          </div>
          <div className="w-full lg:col-span-3 flex max-lg:flex-col lg:items-center text-sm justify-center">
            <p className='lg:hidden font-bold'>Registrado en: </p>
            <p className="line-clamp-1 truncate lg:text-center">{parseToLocalTime(new Date(categoria.created_at || 0))}</p>
          </div>
          <div className="w-full lg:col-span-3 flex max-lg:flex-col lg:items-center text-sm justify-center">
            <p className='lg:hidden font-bold'>Actualizado en: </p>
            <p className="line-clamp-1 truncate lg:text-center">{parseToLocalTime(new Date(categoria.updated_at || 0))}</p>
          </div>
          <EditAndDeleteButtons
            onView={() => handleVerCategoria(categoria)}
            onEdit={() => handeEditarCategoria(categoria)}
            onDelete={() => handleEliminarCategoria(categoria.id || 0)}
          />
        </div>
      ))}
    </div>
  );
}