'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { categorias } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={categorias} />
}
