'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { atributoValores } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={atributoValores} />
}
