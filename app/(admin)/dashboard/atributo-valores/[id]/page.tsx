'use client'
import { DetalleRecurso } from "../../../../../components/detalle/DetalleRecurso"
import { detalles } from "../../../../../components/detalle/detalles"

export default function Page() {
  return <DetalleRecurso config={detalles.atributoValor} />
}
