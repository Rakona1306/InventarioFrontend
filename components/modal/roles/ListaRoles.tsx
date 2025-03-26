import { RolInterface } from "@/interfaces/RolInterface";
import { parseToLocalTime } from "../../../logic/parseToLocalTime";
import { EditAndDeleteButtons } from "../../buttons/EditAndDeleteButtons";
import { useAdmin } from "../../../context/AdminContext";
import EliminarRol from "./EliminarRol";
import { VerRol } from "./VerRol";
import EditarRoles from "./EditarRol";

export default function ListRoles({ roles, setRoles }: { roles: RolInterface[], setRoles: React.Dispatch<React.SetStateAction<RolInterface[]>> }) {
  const { setModalContent, openModal } = useAdmin();
  const handleEditarRol = (rol: RolInterface) => {
    setModalContent(<EditarRoles rol={rol} setRoles={setRoles} />)
    openModal()
  };
  const handleEliminarRol = (id: number) => {
    setModalContent(<EliminarRol id={id} />)
    openModal()
  };
  const handleVerRol = (rol: RolInterface) => {
    setModalContent(<VerRol rol={rol} />)
    openModal()
  }

  return (
    <div className="w-full space-y-3">
      {roles?.map((rol: RolInterface, index: number) => (
        <div
          className={`w-full min-h-12 ${index % 2 === 0 ? 'bg-gray-200' : '' } hover:bg-gray-300 hover:font-bold transition-all duration-300 max-lg:flex max-lg:p-8 rounded-xl max-lg:mx-auto max-lg:bg-white-100/70 max-lg:shadow-lg max-lg:shadow-gray-400 max-lg:flex-col gap-5  lg:grid lg:grid-cols-12 text-black-main lg:text-black-700`}
          key={rol.id}
        >
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Código: </p>
            <p className="line-clamp-1 truncate lg:text-center">{rol.id}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Nombre: </p>
            <p className="line-clamp-1 truncate lg:text-center">{rol.name}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Fecha de Creación: </p>
            <p className="line-clamp-1 truncate lg:text-center">{parseToLocalTime(rol.created_at)}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-3">
            <p className='lg:hidden font-bold'>Fecha de Actualización: </p>
            <p className="line-clamp-1 truncate lg:text-center">{parseToLocalTime(rol.updated_at)}</p>
          </div>
          <EditAndDeleteButtons
            onView={() => handleVerRol(rol)}
            onEdit={() => handleEditarRol(rol)}
            onDelete={() => handleEliminarRol(rol.id || 0)}
          />
        </div>
      ))}
    </div>
  );
}