import { ComprasResponse } from "@/interfaces/CompraInterface"
import { getServerSideProps } from "@/logic/getServerSideProps"
import { notFound } from "next/navigation"
import ComprasMovPagina from "../../../../../../components/modal/movimientos/ComprasMovPagina"
import SalidasMovPagina from "../../../../../../components/modal/movimientos/SalidasMovPagina"
import { SalidasResponse } from "@/interfaces/SalidaInterface"

export default async function MovimientosPage ({
  params,
  searchParams
}: {
  params: Promise<{ modo: string, page: string }>
  searchParams: Promise<{ nombre?: string, orden?: string, fecha?: string}>
}) {
  const { modo, page } = await params
  const { orden, nombre, fecha } = await searchParams

  if (modo === 'compras') {
    const data: ComprasResponse = await getServerSideProps(`comprasMov/10/${page}${nombre ? `/${nombre}` : '/todos'}${orden ? `/${orden}` : '/desc'}${fecha ? `/${fecha}` : '/todos'}`)

    return (
      <>
        <ComprasMovPagina comprasData={data} nombreFecha={fecha} nombreOrden={orden} nombreProducto={nombre} />
      </>
    )
  }
  else if (modo === 'salidas') {
    const data: SalidasResponse = await getServerSideProps(`salidasMov/10/${page}${nombre ? `/${nombre}` : '/todos'}${orden ? `/${orden}` : '/desc'}${fecha ? `/${fecha}` : '/todos'}`)

    return (
      <>
        <SalidasMovPagina salidasData={data} nombreFecha={fecha} nombreOrden={orden} nombreProducto={nombre} />
      </>
    )
  } else {
    notFound()
  }
}