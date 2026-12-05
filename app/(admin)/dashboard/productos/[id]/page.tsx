import { getServerSideProps } from "@/logic/getServerSideProps"
import { ProductoDetalleResponse } from "@/interfaces/ProductoInterface"
import ProductoDetalle from "../../../../../components/modal/productos/ProductoDetalle"

export default async function ProductoDetallePage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const data: ProductoDetalleResponse = await getServerSideProps(`productos/${id}`)

  return <ProductoDetalle data={data} />
}
