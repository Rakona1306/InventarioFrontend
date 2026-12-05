'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { ubicaciones } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={ubicaciones} />
}
