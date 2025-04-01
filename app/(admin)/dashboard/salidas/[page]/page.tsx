'use server'

import { SalidasResponse } from "@/interfaces/SalidaInterface"
import { getServerSideProps } from "@/logic/getServerSideProps"
import SalidasPagina from "../../../../../components/modal/salidas/SalidasPagina"


export default async function SalidasPage({
  params,
  searchParams
}: {
  params: Promise<{ page: string }>,
  searchParams: Promise<{ nombre?: string, orden?: string, fecha?: string}>
  
}) {
  const { page } = await params
  const { orden, nombre, fecha } = await searchParams

  const data: SalidasResponse = await getServerSideProps(`salidas/10/${page}${nombre ? `/${nombre}` : '/todos'}${orden ? `/${orden}` : '/desc'}${fecha ? `/${fecha}` : '/todos'}`)

  return (
    <SalidasPagina salidasData={data} nombreOrden={orden} nombreProducto={nombre} nombreFecha={fecha} />
  )
}