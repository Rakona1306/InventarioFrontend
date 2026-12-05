'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { unidadesMedida } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={unidadesMedida} />
}
