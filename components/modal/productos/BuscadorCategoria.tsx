'use client'

import { useEffect, useState } from "react"
import { FaTimes } from "react-icons/fa"
import { apiAuth } from "../../../fonts/helper/global"

interface CategoriaSugerencia {
  id: number
  nombre: string
  total_productos: number
}

// Buscador con autocompletado contra GET /productos/categorias (máx. 5 resultados).
// Al elegir una, se aplica su id como filtro (onSelect); la "x" limpia el filtro.
export default function BuscadorCategoria({ nombreInicial, onSelect }: {
  nombreInicial?: string
  onSelect: (id: string) => void
}) {
  const [texto, setTexto] = useState(nombreInicial || '')
  const [resultados, setResultados] = useState<CategoriaSugerencia[]>([])
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    // Con el buscador abierto busca siempre; sin texto el endpoint devuelve 5 por defecto.
    if (!abierto) {
      setResultados([])
      return
    }
    const t = setTimeout(async () => {
      try {
        const { data } = await apiAuth.get(`/productos/categorias`, {
          params: { buscar: texto, activo: 1 },
        })
        setResultados(data?.data || [])
      } catch {
        setResultados([])
      }
    }, 300)
    return () => clearTimeout(t)
  }, [texto, abierto])

  const elegir = (c: CategoriaSugerencia) => {
    setTexto(c.nombre)
    setResultados([])
    setAbierto(false)
    onSelect(String(c.id))
  }

  const limpiar = () => {
    setTexto('')
    setResultados([])
    onSelect('')
  }

  return (
    <div className="relative w-full">
      <div className="flex">
        <input
          type="text"
          placeholder="Escribe una categoría"
          className="px-2 py-2 border-2 rounded-s-main border-black-main text-sm w-full"
          value={texto}
          onChange={(e) => { setTexto(e.target.value); setAbierto(true) }}
          onFocus={() => setAbierto(true)}
          onBlur={() => setTimeout(() => setAbierto(false), 150)}
        />
        <button
          type="button"
          title="Quitar filtro de categoría"
          className="px-3 border-2 border-s-0 rounded-e-main bg-rojo_section border-black-main flex justify-center items-center"
          onClick={limpiar}
        >
          <FaTimes color="white" />
        </button>
      </div>
      {abierto && resultados.length > 0 && (
        <ul className="absolute z-20 w-full mt-1 bg-white-main border-2 border-black-main rounded-main overflow-hidden shadow-lg">
          {resultados.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-200 flex justify-between"
                onMouseDown={() => elegir(c)}
              >
                <span>{c.nombre}</span>
                <span className="text-gray-500">{c.total_productos} prod.</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
