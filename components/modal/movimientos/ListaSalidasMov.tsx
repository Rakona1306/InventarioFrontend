import { SalidaInterface } from '@/interfaces/SalidaInterface'
import React from 'react'
import { parseToLocalTime } from '../../../logic/parseToLocalTime'
import Image from "next/image";
import Empty from "@/assets/empty.svg"
import { motion } from "framer-motion";

export default function ListaSalidasMov({ salidas }: { salidas: SalidaInterface[] }) {
  return (
    <div className="w-full space-y-3">
      {
        salidas.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full flex flex-col justify-center items-center h-full"
          >
            <h1 className="text-2xl font-bold text-center font-logosperu">No hay salidas</h1>
            <Image src={Empty} alt="Imagen" width={500} height={500} />
          </motion.div>
        )
      }
      {salidas.length !== 0 && salidas?.map((salida: SalidaInterface, index: number) => (
        <div
        className={`w-full min-h-12 ${index % 2 === 0 ? 'bg-gray-200' : '' } hover:bg-gray-300 hover:font-bold transition-all duration-300 max-lg:flex max-lg:p-8 rounded-xl max-lg:mx-auto max-lg:bg-white-100/70 max-lg:shadow-lg max-lg:shadow-gray-400 max-lg:flex-col gap-5  lg:grid lg:grid-cols-12 text-black-main lg:text-black-700`}
          key={salida.id}
        >
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Código: </p>
            <p className="truncate lg:text-center">{salida.id}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Producto: </p>
            <p className="truncate lg:text-center">{salida.producto?.nombre || ''}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-1">
            <p className='lg:hidden font-bold'>Precio: </p>
            <p className=" truncate lg:text-center">{'S/. ' + salida.producto?.precio || ''}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Cantidad: </p>
            <p className="w-fit truncate lg:text-center">{salida.cantidad || '-'}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-1">
            <p className='lg:hidden font-bold'>Total: </p>
            <p>{'-'}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Comprobante: </p>
            <p className="w-fit truncate lg:text-center">{'-'}</p>
          </div>
          <div className="w-full flex max-lg:flex-col lg:items-center text-sm justify-center lg:col-span-2">
            <p className='lg:hidden font-bold'>Fecha de Registro: </p>
            <p className="w-fit truncate lg:text-center">{parseToLocalTime(salida.created_at)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
