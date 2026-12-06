/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { ReactNode, useCallback, useEffect, useState } from "react"
import { useFormik } from "formik"
import { AnyObject, ObjectSchema } from "yup"
import { AxiosError } from "axios"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { Pagination, Stack } from "@mui/material"
import { FaSearch } from "react-icons/fa"
import { apiAuth } from "../../fonts/helper/global"
import { InputForm } from "../form/InputForm"
import { Errors } from "../form/Errors"
import { AccionIcono, Columna, Fila, Tabla } from "../tabla/Tabla"

export type { Fila, Columna }

export interface Campo {
  name: string
  label: string
  type?: 'text' | 'number' | 'email' | 'password' | 'date' | 'checkbox' | 'select' | 'textarea'
  step?: number
  // Select alimentado por un GET; url puede depender de otros valores del form (null = no cargar)
  opciones?: { url: string | ((v: Fila) => string | null); label: (r: Fila) => string; lista?: (d: any) => Fila[] }
  fijas?: { value: string; label: string }[]   // select con opciones estáticas
  soloCrear?: boolean
}

export interface RecursoConfig {
  titulo: string
  listUrl: string                 // GET paginado → { data, total }
  url: string                     // POST url, PUT/DELETE url/{id}
  columnas: Columna[]
  verHref?: (f: Fila) => string | null | undefined  // vista de detalle con todas las conexiones
  campos: Campo[]
  schema: ObjectSchema<AnyObject>
  schemaEditar?: ObjectSchema<AnyObject>
  query?: Fila                    // filtros fijos del listado
  fijos?: Fila                    // valores que se envían siempre al crear (ej. id_producto)
  filtros?: Campo[]               // selects de filtro (query params)
  buscar?: boolean
  crear?: boolean
  editar?: boolean
  eliminar?: boolean
  rutaFila?: (f: Fila) => string  // PUT/DELETE; por defecto `${url}/${id}`
  cargarFila?: (f: Fila) => Promise<Fila>              // si el listado no trae todos los campos
  guardar?: (v: Fila, fila: Fila | null) => Promise<unknown>  // reemplaza POST/PUT por defecto
  acciones?: (f: Fila, recargar: () => void) => ReactNode
}

const LIMITE = 10

export const mensajeError = (error: unknown, porDefecto = 'Ocurrió un error') => {
  if (error instanceof AxiosError) {
    if (error.response?.status === 401) window.location.href = '/login'
    const d = error.response?.data
    return d?.error || d?.message || porDefecto
  }
  return porDefecto
}

// Estilo único de inputs/selects: también lo usan los filtros y selects fuera de CrudPagina (productos, usuarios).
export const claseInput = "mt-1 block w-full px-4 py-2 border-2 rounded-main shadow-sm focus:outline-none focus:border-secundario-300"

function useOpciones(campo: Campo, values: Fila) {
  const [opciones, setOpciones] = useState<Fila[]>([])
  const o = campo.opciones
  const url = o ? (typeof o.url === 'function' ? o.url(values) : o.url) : null
  useEffect(() => {
    if (!o || !url) { setOpciones([]); return }
    apiAuth.get(url, { params: { limite: 500 } })
      .then(({ data }) => setOpciones(o.lista ? o.lista(data) : (data?.data ?? data ?? [])))
      .catch(() => setOpciones([]))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url])
  return opciones
}

export function SelectRemoto({ campo, values, value, onChange, onBlur, vacio = 'Seleccione...' }: {
  campo: Campo; values: Fila; value: any; onChange: any; onBlur?: any; vacio?: string
}) {
  const opciones = useOpciones(campo, values)
  return (
    <select id={campo.name} name={campo.name} value={value ?? ''} onChange={onChange} onBlur={onBlur} className={claseInput}>
      {!campo.fijas && <option value="">{vacio}</option>}
      {campo.fijas?.map((op) => <option key={op.value} value={op.value}>{op.label}</option>)}
      {opciones.map((op) => <option key={op.id} value={op.id}>{campo.opciones!.label(op)}</option>)}
    </select>
  )
}

// '' → null y fechas "YYYY-MM-DD hh:mm:ss" → "YYYY-MM-DD"
const normalizar = (v: Fila) => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x === '' ? null : x]))

export function FormularioRecurso({ campos, schema, inicial, onSubmit, textoBoton, onCancel }: {
  campos: Campo[]
  schema: ObjectSchema<AnyObject>
  inicial?: Fila | null
  onSubmit: (v: Fila) => Promise<unknown>
  textoBoton: string
  onCancel?: () => void
}) {
  const initialValues = Object.fromEntries(campos.map((c) => {
    const v = inicial?.[c.name]
    if (c.type === 'checkbox') return [c.name, v === undefined || v === null ? true : !!Number(v)]
    if (c.type === 'date') return [c.name, v ? String(v).slice(0, 10) : '']
    return [c.name, v ?? '']
  }))

  const formik = useFormik({
    initialValues,
    validationSchema: schema,
    enableReinitialize: true,
    onSubmit: async (values, { setErrors }) => {
      try {
        await onSubmit(normalizar(values))
      } catch (error) {
        const errs = error instanceof AxiosError ? error.response?.data?.errors : null
        if (errs) setErrors(Object.fromEntries(Object.entries(errs).map(([k, m]) => [k, (m as string[])[0]])))
        toast.error(mensajeError(error))
      }
    },
  })
  const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = formik

  return (
    <form onSubmit={handleSubmit} className="w-full bg-white-main rounded-xl shadow p-4 space-y-1">
      <div className="grid md:grid-cols-2 gap-x-4">
        {campos.map((c) => {
          const err = errors[c.name] as string | undefined
          const tc = touched[c.name] as boolean | undefined
          return (
            <div key={c.name} className={c.type === 'textarea' ? 'md:col-span-2' : ''}>
              {c.type === 'checkbox' ? (
                <label className="flex items-center gap-2 mt-7 text-sm">
                  <input type="checkbox" name={c.name} checked={!!values[c.name]} onChange={handleChange} className="w-5 h-5" />
                  {c.label}
                </label>
              ) : c.type === 'select' ? (
                <>
                  <label htmlFor={c.name} className="block text-sm text-black-900">{c.label}</label>
                  <SelectRemoto campo={c} values={values} value={values[c.name]} onChange={handleChange} onBlur={handleBlur} />
                </>
              ) : c.type === 'textarea' ? (
                <>
                  <label htmlFor={c.name} className="block text-sm text-black-900">{c.label}</label>
                  <textarea id={c.name} name={c.name} value={values[c.name] ?? ''} onChange={handleChange} onBlur={handleBlur} rows={3} className={claseInput} />
                </>
              ) : (
                <InputForm
                  id={c.name} name={c.name} label={c.label} type={c.type ?? 'text'} step={c.step}
                  placeholder={c.label} value={values[c.name]} onChange={handleChange} onBlur={handleBlur}
                  className={err && tc ? 'border-red-500' : ''}
                />
              )}
              <Errors errors={err} touched={tc} />
            </div>
          )
        })}
      </div>
      <div className="flex gap-3 justify-end">
        {onCancel && (
          <button type="button" onClick={onCancel} className="px-5 py-2 rounded-main bg-gray-300 hover:bg-gray-400 transition-colors">Cancelar</button>
        )}
        <button type="submit" disabled={isSubmitting} className="px-5 py-2 rounded-main bg-rojo_section text-white-main hover:opacity-80 transition-all disabled:opacity-50">
          {isSubmitting ? 'Guardando...' : textoBoton}
        </button>
      </div>
    </form>
  )
}

export function CrudPagina({ config, embebido = false }: { config: RecursoConfig; embebido?: boolean }) {
  const [filas, setFilas] = useState<Fila[]>([])
  const [total, setTotal] = useState(0)
  const [pagina, setPagina] = useState(1)
  const [texto, setTexto] = useState('')
  const [buscar, setBuscar] = useState('')
  const [filtros, setFiltros] = useState<Fila>({})
  const [editando, setEditando] = useState<Fila | 'nuevo' | null>(null)
  const [cargando, setCargando] = useState(false)

  const cargar = useCallback(async () => {
    setCargando(true)
    try {
      const params = Object.fromEntries(Object.entries({ ...config.query, ...filtros, buscar }).filter(([, v]) => v !== '' && v != null))
      const { data } = await apiAuth.get(config.listUrl, { params: { ...params, limite: LIMITE, offset: (pagina - 1) * LIMITE } })
      setFilas(data?.data ?? [])
      setTotal(data?.total ?? 0)
    } catch (error) {
      toast.error(mensajeError(error, `No se pudo cargar ${config.titulo.toLowerCase()}`))
    } finally {
      setCargando(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.listUrl, pagina, buscar, filtros])

  useEffect(() => { cargar() }, [cargar])

  const ruta = (f: Fila) => config.rutaFila ? config.rutaFila(f) : `${config.url}/${f.id}`

  const abrirEditar = async (f: Fila) => {
    try {
      setEditando(config.cargarFila ? await config.cargarFila(f) : f)
    } catch (error) {
      toast.error(mensajeError(error, 'No se pudo cargar el registro'))
    }
  }

  const guardar = async (values: Fila) => {
    const fila = editando === 'nuevo' ? null : editando
    const payload = fila ? values : { ...values, ...config.fijos }
    if (config.guardar) await config.guardar(payload, fila)
    else if (fila) await apiAuth.put(ruta(fila), payload)
    else await apiAuth.post(config.url, payload)
    toast.success(fila ? 'Registro actualizado' : 'Registro creado')
    setEditando(null)
    cargar()
  }

  const eliminar = async (f: Fila) => {
    if (!window.confirm('¿Seguro que desea eliminar este registro?')) return
    try {
      await apiAuth.delete(ruta(f))
      toast.success('Registro eliminado')
      cargar()
    } catch (error) {
      toast.error(mensajeError(error, 'No se pudo eliminar'))
    }
  }

  const camposForm = config.campos.filter((c) => editando === 'nuevo' || !c.soloCrear)
  const totalPaginas = Math.max(1, Math.ceil(total / LIMITE))
  const conAcciones = config.editar !== false || config.eliminar !== false || !!config.acciones

  return (
    <section className={`w-full space-y-4 ${embebido ? '' : 'mt-14 lg:mt-0'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 max-lg:px-2">
        {embebido
          ? <h2 className="font-bold text-lg lg:text-xl">{config.titulo}</h2>
          : <motion.h2 className="text-2xl font-bold font-logosperu" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }}>{config.titulo}</motion.h2>}
        {config.crear !== false && editando === null && (
          <button type="button" onClick={() => setEditando('nuevo')} className="rounded-main bg-black-main text-white-main py-2 px-5 text-sm hover:bg-black-900 transition-all">
            Agregar
          </button>
        )}
      </div>

      {editando !== null && (
        <FormularioRecurso
          campos={camposForm}
          schema={editando !== 'nuevo' && config.schemaEditar ? config.schemaEditar : config.schema}
          inicial={editando === 'nuevo' ? null : editando}
          onSubmit={guardar}
          onCancel={() => setEditando(null)}
          textoBoton={editando === 'nuevo' ? 'Crear' : 'Guardar cambios'}
        />
      )}

      {(config.buscar !== false || config.filtros?.length) && (
        <div className="flex flex-col md:flex-row gap-3 max-lg:px-2">
          {config.buscar !== false && (
            <form className="flex w-full" onSubmit={(e) => { e.preventDefault(); setPagina(1); setBuscar(texto) }}>
              <label htmlFor={`buscar-${config.titulo}`} className="sr-only">Buscar</label>
              <input id={`buscar-${config.titulo}`} type="text" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Buscar..." className="px-2 py-2 border-2 rounded-s-xl border-black-main text-sm w-full" />
              <button type="submit" title="Buscar" className="px-3 border-2 border-s-0 rounded-e-xl bg-rojo_section border-black-main">
                <FaSearch color="white" />
              </button>
            </form>
          )}
          {config.filtros?.map((c) => (
            <div key={c.name} className="w-full">
              <label htmlFor={c.name} className="sr-only">{c.label}</label>
              <SelectRemoto campo={c} values={filtros} value={filtros[c.name]} vacio={`${c.label}: todos`}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => { setPagina(1); setFiltros({ ...filtros, [c.name]: e.target.value }) }} />
            </div>
          ))}
        </div>
      )}

      <Tabla
        columnas={config.columnas}
        filas={filas}
        cargando={cargando}
        verHref={config.verHref}
        acciones={conAcciones ? (f) => (
          <>
            {config.editar !== false && <AccionIcono tipo="editar" onClick={() => abrirEditar(f)} />}
            {config.eliminar !== false && <AccionIcono tipo="eliminar" onClick={() => eliminar(f)} />}
            {config.acciones?.(f, cargar)}
          </>
        ) : undefined}
      />

      {totalPaginas > 1 && (
        <div className="w-full flex justify-center">
          <Stack spacing={2}>
            <Pagination count={totalPaginas} page={pagina} onChange={(_, v) => setPagina(v)} />
          </Stack>
        </div>
      )}
    </section>
  )
}
