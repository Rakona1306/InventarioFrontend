'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { almacenes } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={almacenes} />
}
