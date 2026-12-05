'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { proveedores } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={proveedores} />
}
