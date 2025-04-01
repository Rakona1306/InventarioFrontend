'use client'

import { CompraInterface } from "@/interfaces/CompraInterface";
import Link from "next/link";
import { parseToLocalTime } from "../../../logic/parseToLocalTime";
import Image from "next/image";
import Empty from "@/assets/empty.svg"
import { motion } from "framer-motion";

export default function ListCompras({ compras }: { compras: CompraInterface[] }) {
  return (
    <div className="w-full space-y-3">
      {
        compras.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full flex flex-col justify-center items-center h-full"
          >
            <h1 className="text-2xl font-bold text-center font-logosperu">No hay compras</h1>
            <Image src={Empty} alt="Imagen" width={500} height={500} />
          </motion.div>
        )
      }
      {compras.length !== 0 && compras.map((compra: CompraInterface, index: number) => (
        <div
        className={`w-full min-h-12 ${index % 2 === 0 ? 'bg-gray-200' : '' } hover:bg-gray-300 hover:font-bold transition-all duration-300 max-lg:flex max-lg:p-8 rounded-xl max-lg:mx-auto max-lg:bg-white-100/70 max-lg:shadow-lg max-lg:shadow-gray-400 max-lg:flex-col gap-5  lg:grid lg:grid-cols-12 text-black-main lg:text-black-700`}
          key={compra.id}
        >
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-1">
            <p className='lg:hidden font-bold'>Código: </p>
            <p className="line-clamp-1 truncate">{compra.id}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Producto: </p>
            <p className="line-clamp-1 truncate">{compra.producto?.nombre || ''}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-1">
            <p className='lg:hidden font-bold'>Cantidad: </p>
            <p className="line-clamp-1 truncate">{compra.cantidad}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Comprobante: </p>
            {
              compra.comprobante
                ? <Link target='_blank' href={`${compra.comprobante}`} className='text-blue-500'>Ver Comprobante</Link>
                : <p>-</p>
            }
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-1">
            <p className='lg:hidden font-bold truncate'>Días Útiles: </p>
            <p className="line-clamp-1 truncate">{compra.vida_utiles_dias || '-'}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Fecha de Registro: </p>
            <p className="line-clamp-1 truncate">{parseToLocalTime(compra.fecha_ingreso)}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Fecha de Vencimiento: </p>
            <p className="line-clamp-1 truncate">{parseToLocalTime(compra.fecha_vencimiento)}</p>
          </div>
          {/*<EditAndDeleteButtons
          onEdit={() => handleEditarInsumo(compra)}
          onDelete={() => handleEliminarInsumo(compra.id || 0)}
        />*/}
        </div>
      ))}
    </div>
  )
}