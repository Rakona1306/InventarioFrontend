'use client'

import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { IoArrowBack } from "react-icons/io5"
import { parseToLocalTime } from "../../../logic/parseToLocalTime"
import { ProductoDetalleResponse } from "@/interfaces/ProductoInterface"
import { ProductoSchema } from "@/schemas/RecursosSchemas"
import { apiAuth } from "../../../fonts/helper/global"
import { useAdmin } from "../../../context/AdminContext"
import { CrudPagina, FormularioRecurso, mensajeError } from "../../crud/CrudPagina"
import { lotes, movimientosProducto, proveedoresProducto, stockProducto, variantes } from "../../crud/recursos"
import { rutas } from "../../tabla/Tabla"
import { camposProducto } from "./AgregarProducto"

const Campo = ({ label, value, href }: { label: string, value: React.ReactNode, href?: string | null }) => (
  <div>
    <dt className="text-sm text-gray-500">{label}</dt>
    <dd className="font-semibold">{href && value ? <Link href={href} className="text-rojo_section hover:underline">{value}</Link> : (value ?? '-')}</dd>
  </div>
)

export default function ProductoDetalle({ data }: { data: ProductoDetalleResponse }) {
  const router = useRouter()
  const { setModalContent, openModal, closeModal } = useAdmin()

  // El backend responde 404 sin la forma esperada cuando el producto no existe.
  if (!data?.producto) {
    return (
      <div className="w-full p-8 space-y-4">
        <h1 className="text-2xl font-bold">Producto no encontrado</h1>
        <Link href="/dashboard/productos" className="text-rojo_section underline">Volver a productos</Link>
      </div>
    )
  }

  const { producto } = data
  const activo = data.variantes.some((v) => Number(v.activo))

  const editar = () => {
    setModalContent(
      <div className="p-2 space-y-4">
        <h2 className="text-2xl font-semibold text-center">Editar producto</h2>
        <FormularioRecurso
          campos={camposProducto}
          schema={ProductoSchema}
          inicial={producto}
          textoBoton="Guardar cambios"
          onSubmit={async (v) => {
            await apiAuth.put(`/productos/${producto.id}`, v)
            toast.success('Producto actualizado')
            closeModal()
            router.refresh()
          }}
        />
      </div>
    )
    openModal()
  }

  const cambiarEstado = async () => {
    try {
      const { data: r } = await apiAuth.put(`/productos/${producto.id}/estado`, { activo: !activo })
      toast.success(`${r.activo ? 'Activado' : 'Desactivado'}: ${r.variantes_afectadas} variante(s)`)
      router.refresh()
    } catch (error) {
      toast.error(mensajeError(error))
    }
  }

  const eliminar = async () => {
    if (!window.confirm('¿Seguro que desea eliminar este producto?')) return
    try {
      await apiAuth.delete(`/productos/${producto.id}`)
      toast.success('Producto eliminado')
      router.push('/dashboard/productos')
    } catch (error) {
      toast.error(mensajeError(error, 'No se pudo eliminar (si tiene stock o movimientos, desactívelo)'))
    }
  }

  return (
    <div className="w-full mt-14 lg:mt-0 p-2 lg:p-4 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-bold text-xl lg:text-3xl">{producto.nombre}</h1>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={editar} className="px-3 py-2 rounded-lg bg-green-600 text-white-main hover:opacity-80">Editar</button>
          <button type="button" onClick={cambiarEstado} className="px-3 py-2 rounded-lg bg-orange-500 text-white-main hover:opacity-80">
            {activo ? 'Desactivar' : 'Activar'}
          </button>
          <button type="button" onClick={eliminar} className="px-3 py-2 rounded-lg bg-red-600 text-white-main hover:opacity-80">Eliminar</button>
          <Link href="/dashboard/productos" className="flex items-center gap-1 px-3 py-2 rounded-lg bg-rojo_section text-white-main hover:opacity-80 transition-all">
            <IoArrowBack /> Volver
          </Link>
        </div>
      </div>

      <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-white-main rounded-xl shadow p-4">
        <Campo label="Código" value={producto.id} />
        <Campo label="SKU" value={producto.nombre_sku} />
        <Campo label="Categoría" value={producto.categoria} href={rutas.categoria(producto.id_categoria)} />
        <Campo label="Marca" value={producto.marca} href={rutas.marca(producto.id_marca)} />
        <Campo label="Unidad de medida" value={producto.unidad_medida ? `${producto.unidad_medida} (${producto.abreviatura || ''})` : null} href={rutas.unidad(producto.id_unidad_medida)} />
        <Campo label="Requiere vencimiento" value={producto.requiere_vencimiento ? 'Sí' : 'No'} />
        <Campo label="Estado" value={activo ? 'Activo' : 'Inactivo'} />
        <Campo label="Fecha de registro" value={parseToLocalTime(producto.created_at as unknown as Date)} />
        <Campo label="Última actualización" value={parseToLocalTime(producto.updated_at as unknown as Date)} />
      </dl>
      <section className="w-full">
        <p className="font-bold text-lg">Descripción:</p>
        <p>{producto.descripcion || '-'}</p>
      </section>

      <CrudPagina config={variantes(producto.id)} embebido />
      <CrudPagina config={lotes(producto.id)} embebido />
      <CrudPagina config={stockProducto(producto.id)} embebido />
      <CrudPagina config={proveedoresProducto(producto.id)} embebido />
      <CrudPagina config={movimientosProducto(producto.id)} embebido />
    </div>
  )
}
