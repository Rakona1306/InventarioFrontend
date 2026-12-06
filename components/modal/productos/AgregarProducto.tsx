'use client'

import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { apiAuth } from "../../../fonts/helper/global"
import { Campo, FormularioRecurso } from "../../crud/CrudPagina"
import { sel } from "../../crud/recursos"
import { ProductoCrearSchema } from "@/schemas/RecursosSchemas"
import { ProductoDetalleResponse } from "@/interfaces/ProductoInterface"
import { ProductoCrearPayload } from "@/interfaces/Api"

// Cabecera del producto (POST y PUT /productos)
export const camposProducto: Campo[] = [
  { name: 'nombre', label: 'Nombre' },
  { name: 'nombre_sku', label: 'SKU del producto' },
  sel.categoria(), sel.marca(), sel.unidad(),
  { name: 'requiere_vencimiento', label: 'Requiere vencimiento', type: 'checkbox' },
  { name: 'descripcion', label: 'Descripción', type: 'textarea' },
]

// Alta mínima: cabecera + primera variante. Variantes extra, proveedores, lotes y stock se gestionan en el detalle.
const camposPrimeraVariante: Campo[] = [
  { name: 'codigo_sku', label: 'SKU de la primera variante' },
  { name: 'precio_compra', label: 'Precio compra', type: 'number', step: 0.01 },
  { name: 'precio_venta', label: 'Precio venta', type: 'number', step: 0.01 },
]

export default function AgregarProducto({ onCancel }: { onCancel?: () => void }) {
  const router = useRouter()

  return (
    <div className="p-2 space-y-4 bg-white-main rounded-xl shadow">
      <h2 className="text-2xl font-semibold text-center">Agregar producto</h2>
      <FormularioRecurso
        campos={[...camposProducto, ...camposPrimeraVariante]}
        schema={ProductoCrearSchema}
        inicial={{ requiere_vencimiento: 0 }}
        textoBoton="Crear producto"
        onCancel={onCancel}
        onSubmit={async (v) => {
          const { codigo_sku, precio_compra, precio_venta, ...cabecera } = v
          const payload = { ...cabecera, variantes: [{ codigo_sku, precio_compra, precio_venta, activo: 1 }] } as ProductoCrearPayload
          const { data } = await apiAuth.post<ProductoDetalleResponse>('/productos', payload)
          toast.success('Producto creado')
          onCancel?.()
          router.push(`/dashboard/productos/${data.producto.id}`)
        }}
      />
    </div>
  )
}
