import { ComprasResponse } from "@/interfaces/CompraInterface"
import { getServerSideProps } from "@/logic/getServerSideProps"
import CompraPagina from "../../../../../components/modal/compras/CompraPagina"

export default async function ComprasPage ({
  params,
  searchParams
}: {
  params: Promise<{ page: string }>,
  searchParams: Promise<{ nombre?: string, orden?: string, fecha?: string}>
}) {
  const { page } = await params
  const { orden, nombre, fecha } = await searchParams
  const data: ComprasResponse = await getServerSideProps(`compras/10/${page}/${nombre ? `${nombre}` : 'todos'}/${orden ? `${orden}` : 'desc'}/${fecha ? `${fecha}` : 'todos'}`)

  console.log(data)

  return (
    <>
      <CompraPagina comprasData={data} nombreOrden={orden} nombreProducto={nombre} nombreFecha={fecha} />
    </>
  )
}