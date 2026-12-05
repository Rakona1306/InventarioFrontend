'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { paginas } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={paginas} />
}
