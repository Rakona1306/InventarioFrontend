'use client'

import Image from "next/image"
import { motion } from "framer-motion"
import Logos from "@/assets/logos.png"

export default function BienvenidaPage() {
  return (
    <div className="w-full min-h-[70dvh] flex flex-col items-center justify-center text-center gap-6 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Image src={Logos} alt="Logo" width={180} height={180} priority />
      </motion.div>
      <motion.h1
        className="text-3xl lg:text-5xl font-bold font-logosperu"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        ¡Bienvenido!
      </motion.h1>
      <motion.p
        className="text-gray-500 max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        Has iniciado sesión en el sistema de inventario. Usa el menú lateral para
        acceder a tus módulos.
      </motion.p>
    </div>
  )
}
