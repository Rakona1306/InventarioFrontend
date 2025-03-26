'use client'

import { ProveedorInterface } from "@/interfaces/ProveedorInterface"
import { EditAndDeleteButtons } from "../../buttons/EditAndDeleteButtons";
import EditarProveedor from "./EditarProveedor";
import EliminarProveedor from "./EliminarProveedor";
import { VerProveedor } from "./VerProveedor";
import { useAdmin } from "../../../context/AdminContext";

export default function ListProveedores({ proveedores, setProveedores }: { proveedores: ProveedorInterface[], setProveedores: React.Dispatch<React.SetStateAction<ProveedorInterface[]>> }) {
  const { setModalContent, openModal } = useAdmin();

  const handleEditarRol = (proveedor: ProveedorInterface) => {
    setModalContent(<EditarProveedor proveedor={proveedor} setProveedores={setProveedores} />);
    openModal();
  };
  const handleEliminarRol = (id: number) => {
    setModalContent(<EliminarProveedor id={id} />);
    openModal();
  };
  const handleVerRol = (proveedor: ProveedorInterface) => {
    setModalContent(<VerProveedor proveedor={proveedor} />)
    openModal()
  }

  return (
    <div className="w-full space-y-3">
      {proveedores?.map((proveedor: ProveedorInterface, index: number) => (
        <div
        className={`w-full min-h-12 ${index % 2 === 0 ? 'bg-gray-200' : '' } hover:bg-gray-300 hover:font-bold transition-all duration-300 max-lg:flex max-lg:p-8 rounded-xl max-lg:mx-auto max-lg:bg-white-100/70 max-lg:shadow-lg max-lg:shadow-gray-400 max-lg:flex-col gap-5  lg:grid lg:grid-cols-12 text-black-main lg:text-black-700`}
          key={proveedor.id}
        >

          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Código: </p>
            <p className="line-clamp-1 truncate">{proveedor.id}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Nombre: </p>
            <p className="line-clamp-1 truncate">{proveedor.name}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Teléfono: </p>
            <p className="line-clamp-1 truncate">{proveedor.phone}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Email: </p>
            <p className="line-clamp-1 truncate">{proveedor.email}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Ubicación: </p>
            <p className="line-clamp-1 truncate">{proveedor.address}</p>
          </div>
          <EditAndDeleteButtons
            onView={() => handleVerRol(proveedor)}
            onEdit={() => handleEditarRol(proveedor)}
            onDelete={() => handleEliminarRol(proveedor.id || 0)}
          />
        </div>
      ))}
    </div>
  );
}