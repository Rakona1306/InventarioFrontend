'use client'

import { Insumo } from "@/interfaces/InsumosInterface";
import { parseToLocalTime } from "../../../logic/parseToLocalTime";
import { EditAndDeleteButtons } from "../../buttons/EditAndDeleteButtons";
import { EditarInsumo } from "./EditarInsumo";
import EliminarInsumo from "./EliminarInsumo";
import { VerInsumo } from "./VerInsumo";
import { useAdmin } from "../../../context/AdminContext";
import { IoWarning } from "react-icons/io5";
import Image from "next/image";
import Empty from "@/assets/empty.svg"
import { motion } from "framer-motion";

export default function ListInsumos({ insumos, setInsumos }: { insumos: Insumo[], setInsumos: React.Dispatch<React.SetStateAction<Insumo[]>> }) {
  const { setModalContent, openModal } = useAdmin();
  const handleEditarInsumo = (insumo: Insumo) => {
    setModalContent(<EditarInsumo insumo={insumo} setInsumos={setInsumos} />);
    openModal();
  };
  const handleEliminarInsumo = (id: number) => {
    setModalContent(<EliminarInsumo id={id} />);
    openModal();
  };
  const handleVerInsumo = (insumo: Insumo) => {
    setModalContent(<VerInsumo insumo={insumo} />)
    openModal()
  }
  return (
    <div className="w-full space-y-3">
      {
        insumos.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full flex flex-col justify-center items-center h-full"
          >
            <h1 className="text-2xl font-bold text-center font-logosperu">No hay insumos</h1>
            <Image src={Empty} alt="Imagen" width={500} height={500} />
          </motion.div>
        )
      }
      {insumos.length !== 0 && insumos?.map((insumo: Insumo, index) => (
        <div
          className={`w-full min-h-12 ${index % 2 === 0 ? 'bg-gray-200/90': 'bg-transparent'} hover:bg-gray-300 hover:font-bold transition-all duration-300 max-lg:flex max-lg:p-8 rounded-xl max-lg:mx-auto max-lg:bg-white-100/70 max-lg:shadow-lg max-lg:shadow-gray-400 max-lg:flex-col gap-5  lg:grid lg:grid-cols-12 text-black-main lg:text-black-700`}
          key={insumo.id}
        >
          <div className="w-full flex max-lg:flex-col py-3 lg:items-center text-sm justify-center lg:col-span-1">
            <p className='lg:hidden font-bold'>Código: </p>
            <p className="truncate lg:text-center">{insumo.id}</p>
          </div>
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center">
            <p className='lg:hidden font-bold'>Nombres: </p>
            <p className="w-fit truncate lg:text-center">{insumo.nombre || ''}</p>
          </div>
          <div className={`w-full lg:col-span-1 flex max-lg:flex-col lg:items-center text-sm justify-center`}>
            <div className={`min-w-14 min-h-14 lg:flex lg:justify-center lg:items-center lg:rounded-full`}>
              <p className='lg:hidden font-bold'>Cantidad: </p>
              <p className="lg:text-center truncate lg:text-base">{insumo.cantidad || ''}</p>
              <span className="text-red-500 ms-1" title="Hay poco stock">{insumo.cantidad < 20 && <IoWarning size={25} />} </span>
            </div>
          </div>
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center ">
            <p className='lg:hidden font-bold'>Proveedor: </p>
            <p className="lg:text-center truncate">{insumo.proveedor?.name || ''}</p>
          </div>
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center ">
            <p className='lg:hidden font-bold'>Categoría: </p>
            <p className="lg:text-center truncate">{insumo.categorias?.nombre}</p>
          </div>
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center ">
            <p className='lg:hidden font-bold'>Fecha de Registro: </p>
            <p className="lg:text-center truncate">{parseToLocalTime(insumo.created_at)}</p>
          </div>
          <EditAndDeleteButtons
            onView={() => handleVerInsumo(insumo)}
            onEdit={() => handleEditarInsumo(insumo)}
            onDelete={() => handleEliminarInsumo(insumo.id || 0)}
          />
        </div>
      ))}
    </div>
  );
}