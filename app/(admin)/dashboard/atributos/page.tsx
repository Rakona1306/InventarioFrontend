'use client'
import { CrudPagina } from "../../../../components/crud/CrudPagina"
import { atributos } from "../../../../components/crud/recursos"

export default function Page() {
  return <CrudPagina config={atributos} />
}
