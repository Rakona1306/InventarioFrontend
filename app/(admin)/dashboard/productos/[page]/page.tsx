import { InsumosResponse } from "@/interfaces/InsumosInterface"
import { getServerSideProps } from "@/logic/getServerSideProps"
import InsumosPagina from "../../../../../components/modal/insumos/InsumosPagina"
import { ProveedorInterface } from "@/interfaces/ProveedorInterface"
import { CategoriaInterface } from "@/interfaces/CategoriaInterface"

export default async function InsumosPage({
  params,
  searchParams
}: {
  params: Promise<{ page: string }>,
  searchParams: Promise<{ nombre?: string, proveedor?: string, orden?: string, categoria?: string }>
}) {
  const { page } = await params

  const { categoria, proveedor, orden, nombre } = await searchParams
  const data: InsumosResponse = await getServerSideProps(`insumos/10/${page}${nombre ? `/${nombre}` : '/todos'}${proveedor ? `/${proveedor}` : '/todos'}${categoria ? `/${categoria}` : '/todos'}${orden ? `/${orden}` : '/desc'}`)
  const proveedores: ProveedorInterface[] = await getServerSideProps(`proveedores`)
  const categorias: CategoriaInterface[] = await getServerSideProps(`categorias`)
  console.log(data)

  return (
    <>
      <InsumosPagina insumosData={data} proveedoresData={proveedores} categoriasData={categorias} nombreOrden={orden} nombreCategoria={categoria} nombreProveedor={proveedor} />
    </>
  )
}