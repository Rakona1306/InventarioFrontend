'use client'

import { useEffect, useState } from "react"
import { useFormik } from "formik"
import * as Yup from "yup"
import { toast } from "sonner"
import { FaBoxOpen, FaTags, FaToggleOff, FaToggleOn, FaWarehouse } from "react-icons/fa6"
import { apiAuth } from "../../fonts/helper/global"
import { useAdmin } from "../../context/AdminContext"
import { CrudPagina, Fila, mensajeError } from "./CrudPagina"
import { presentaciones } from "./recursos"
import { AtributoValor, LoteDetalle, VarianteDetalle } from "@/interfaces/Api"

export function AccionesVariante({ fila, recargar }: { fila: Fila; recargar: () => void }) {
  const { setModalContent, openModal } = useAdmin()
  const abrir = (c: React.ReactNode) => { setModalContent(c); openModal() }

  const cambiarEstado = async () => {
    try {
      await apiAuth.put(`/variantes/${fila.id}/estado`, { activo: !Number(fila.activo) })
      toast.success(Number(fila.activo) ? 'Variante desactivada' : 'Variante activada')
      recargar()
    } catch (error) {
      toast.error(mensajeError(error))
    }
  }

  return (
    <>
      <button type="button" title={Number(fila.activo) ? 'Desactivar' : 'Activar'} aria-label="Cambiar estado" className="text-orange-600" onClick={cambiarEstado}>
        {Number(fila.activo) ? <FaToggleOn size={18} /> : <FaToggleOff size={18} />}
      </button>
      <button type="button" title="Atributos" aria-label="Atributos" className="text-blue-600"
        onClick={() => abrir(<AtributosVariante idVariante={fila.id} alGuardar={recargar} />)}>
        <FaTags />
      </button>
      <button type="button" title="Presentaciones" aria-label="Presentaciones" className="text-purple-600"
        onClick={() => abrir(<CrudPagina config={{ ...presentaciones(fila.id), titulo: `Presentaciones de ${fila.codigo_sku}` }} embebido />)}>
        <FaBoxOpen />
      </button>
    </>
  )
}

// POST /variantes/{id}/atributos — reemplaza todos; un valor por atributo
const AtributosSchema = Yup.object().test('alguno-valido', 'Valor inválido', (v) =>
  Object.values(v ?? {}).every((x) => x === '' || Number(x) > 0))

function AtributosVariante({ idVariante, alGuardar }: { idVariante: number; alGuardar: () => void }) {
  const { closeModal } = useAdmin()
  const [valores, setValores] = useState<AtributoValor[]>([])
  const [inicial, setInicial] = useState<Record<string, string>>({})

  useEffect(() => {
    Promise.all([
      apiAuth.get('/atributo-valores', { params: { limite: 500 } }),
      apiAuth.get<VarianteDetalle>(`/variantes/${idVariante}`),
    ]).then(([vals, det]) => {
      setValores(vals.data?.data ?? [])
      setInicial(Object.fromEntries(det.data.atributos.map((a) => [String(a.id_atributo), String(a.id_atributo_valor)])))
    }).catch((e) => toast.error(mensajeError(e, 'No se pudieron cargar los atributos')))
  }, [idVariante])

  const grupos = valores.reduce<Record<string, AtributoValor[]>>((acc, v) => {
    (acc[v.id_atributo] ??= []).push(v)
    return acc
  }, {})

  const formik = useFormik({
    initialValues: Object.fromEntries(Object.keys(grupos).map((id) => [id, inicial[id] ?? ''])),
    enableReinitialize: true,
    validationSchema: AtributosSchema,
    onSubmit: async (values) => {
      try {
        await apiAuth.post(`/variantes/${idVariante}/atributos`, { atributos: Object.values(values).filter(Boolean).map(Number) })
        toast.success('Atributos actualizados')
        alGuardar()
        closeModal()
      } catch (error) {
        toast.error(mensajeError(error))
      }
    },
  })

  return (
    <form onSubmit={formik.handleSubmit} className="p-4 space-y-4">
      <h2 className="text-2xl font-semibold text-center">Atributos de la variante</h2>
      {Object.keys(grupos).length === 0 && <p className="text-gray-500 text-center">No hay atributos registrados en Catálogos.</p>}
      <div className="grid md:grid-cols-2 gap-4">
        {Object.entries(grupos).map(([id, vals]) => (
          <div key={id}>
            <label htmlFor={`atr-${id}`} className="block text-sm">{vals[0].atributo}</label>
            <select id={`atr-${id}`} name={id} value={formik.values[id] ?? ''} onChange={formik.handleChange}
              className="mt-1 block w-full px-4 py-2 border-2 rounded-main">
              <option value="">Sin valor</option>
              {vals.map((v) => <option key={v.id} value={v.id}>{v.valor}</option>)}
            </select>
          </div>
        ))}
      </div>
      <button type="submit" disabled={formik.isSubmitting} className="mx-auto flex px-5 py-2 rounded-main bg-rojo_section text-white-main hover:opacity-80 disabled:opacity-50">
        {formik.isSubmitting ? 'Guardando...' : 'Guardar atributos'}
      </button>
    </form>
  )
}

export function AccionesLote({ fila }: { fila: Fila }) {
  const { setModalContent, openModal } = useAdmin()
  return (
    <button type="button" title="Ver stock del lote" aria-label="Ver stock del lote" className="text-blue-600"
      onClick={() => { setModalContent(<StockLote id={fila.id} />); openModal() }}>
      <FaWarehouse />
    </button>
  )
}

function StockLote({ id }: { id: number }) {
  const [data, setData] = useState<LoteDetalle | null>(null)
  useEffect(() => {
    apiAuth.get<LoteDetalle>(`/lotes/${id}`).then((r) => setData(r.data)).catch((e) => toast.error(mensajeError(e)))
  }, [id])
  if (!data) return <p className="p-6 text-center">Cargando...</p>
  return (
    <div className="p-4 space-y-3">
      <h2 className="text-2xl font-semibold text-center">Lote {data.lote.codigo_lote}</h2>
      <p className="text-sm text-center">Ingreso: {data.lote.fecha_ingreso ?? '-'} · Vencimiento: {data.lote.fecha_vencimiento ?? '-'}</p>
      {data.stock.length === 0 ? <p className="text-gray-500 text-center">Sin stock</p> : (
        <table className="w-full text-sm">
          <thead><tr className="bg-orange-500 text-white-main"><th className="px-3 py-2 text-left">Almacén</th><th className="px-3 py-2 text-left">Ubicación</th><th className="px-3 py-2 text-left">Cantidad</th></tr></thead>
          <tbody>
            {data.stock.map((s) => <tr key={s.id}><td className="px-3 py-2">{s.almacen}</td><td className="px-3 py-2">{s.ubicacion ?? '-'}</td><td className="px-3 py-2">{s.cantidad}</td></tr>)}
          </tbody>
        </table>
      )}
    </div>
  )
}
