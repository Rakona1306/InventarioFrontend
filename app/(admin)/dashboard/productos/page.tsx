import { getServerSideProps } from "@/logic/getServerSideProps"
import { CategoriaInterface, CategoriasResponse } from "@/interfaces/CategoriaInterface"
import { ProductosResponse } from "@/interfaces/ProductoInterface"
import ProductosPagina from "../../../../components/modal/productos/ProductosPagina"

const PAGE_SIZE = 10

export default async function ProductosPage({
  searchParams
}: {
  searchParams: Promise<{ buscar?: string, categoria?: string, orden?: string, direccion?: string, page?: string }>
}) {
  const { buscar, categoria, orden, direccion, page } = await searchParams
  const currentPage = Math.max(1, Number(page) || 1)

  const query = new URLSearchParams()
  query.set('limite', String(PAGE_SIZE))
  query.set('offset', String((currentPage - 1) * PAGE_SIZE))
  if (buscar) query.set('buscar', buscar)
  if (categoria) query.set('id_categoria', categoria)
  if (orden) query.set('orden', orden)
  if (direccion) query.set('direccion', direccion)

  const data: ProductosResponse = await getServerSideProps(`productos?${query.toString()}`)
  const categoriasData: CategoriasResponse | CategoriaInterface[] = await getServerSideProps(`categorias`)
  const categorias: CategoriaInterface[] = Array.isArray(categoriasData) ? categoriasData : (categoriasData?.categorias || [])

  const totalPages = Math.max(1, Math.ceil((data?.total || 0) / PAGE_SIZE))

  return (
    <ProductosPagina
      productos={data?.data || []}
      totalPages={totalPages}
      currentPage={currentPage}
      categorias={categorias}
      buscar={buscar}
      categoria={categoria}
      orden={orden}
      direccion={direccion}
    />
  )
}
