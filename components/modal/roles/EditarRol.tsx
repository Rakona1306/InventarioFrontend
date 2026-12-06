"use client";
import { PermisoRol, RolDetalle, RolErrorResponse, RolInterface } from "@/interfaces/RolInterface";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { InputForm } from "../../form/InputForm";
import { RolSchema } from "@/schemas/RolSchemas";
import { PaginasInterface } from "@/interfaces/PaginasInterface";
import { toTitleCase } from "../../../logic/parseToTitle";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { apiAuth } from "../../../fonts/helper/global";
import { useRouter } from "next/navigation";
import Errores from "../../form/Errores";

export default function EditarRoles({ rol, onCancel }: { rol: RolInterface; onCancel?: () => void }) {
  const router = useRouter()
  const [paginas, setPaginas] = useState<PaginasInterface[]>([])
  const [selectedValues, setSelectedValues] = useState<number[]>([]);
  const [errores, setErrores] = useState<RolErrorResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const { handleBlur, handleChange, handleSubmit, values, errors, touched } =
    useFormik({
      initialValues: {
        nombre: rol.nombre,
      },
      validationSchema: RolSchema,
      onSubmit: async (values) => {
        if (loading) return
        setLoading(true)
        setErrores(null)
        try {
          await apiAuth.put(`/roles/${rol.id}`, {
            nombre: values.nombre,
            paginas: selectedValues,
          })
          toast.success('Rol actualizado correctamente')
          window.location.reload()
        } catch (error) {
          if (error instanceof AxiosError) {
            if (error.response?.status === 401) {
              router.push('/login')
              return
            }
            setErrores(error.response?.data)
            toast.error(error.response?.data?.message || error.response?.data?.error || 'Hubo un error actualizando el rol')
          } else {
            toast.error('Hubo un error actualizando el rol')
          }
          console.log(error)
        } finally {
          setLoading(false)
        }
      },
    });

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    const isChecked = event.target.checked;
    setSelectedValues((prev) =>
      isChecked ? [...prev, value] : prev.filter((item) => item !== value)
    );
  };

  // Catálogo de páginas + permisos actuales del rol (preseleccionados)
  useEffect(() => {
    const cargar = async () => {
      try {
        const [paginasRes, rolRes] = await Promise.all([
          apiAuth.get<{ data: PaginasInterface[] }>(`/paginas`, { params: { limite: 500 } }),
          apiAuth.get<RolDetalle>(`/roles/${rol.id}`),
        ])
        setPaginas(paginasRes.data.data)
        setSelectedValues(rolRes.data.permisos.map((p: PermisoRol) => p.id_pagina))
      } catch (error) {
        if (error instanceof AxiosError && error.response?.status === 401) {
          router.push('/login')
          return
        }
        toast.error('Hubo un error al cargar los datos del rol')
        console.log(error)
      }
    }
    cargar()
  }, [rol.id, router])

  return (
    <form className="mx-auto p-6 bg-white-main rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-semibold text-center mb-6">Editar Rol</h2>
      <div className="w-full space-y-3">
        <div className="w-full">
          <InputForm
            id="nombre"
            label="Nombre del Rol"
            name="nombre"
            placeholder="Escribe el nuevo nombre del rol"
            type="text"
            value={values.nombre}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {touched.nombre && errors.nombre && <span className="text-red-500">* {errors.nombre}</span>}
          <Errores errores={errores?.errors?.nombre} />
        </div>
        <div className="">
          <h1 className="text-sm">Elija a que secciones pertenece: </h1>
          <section className="mt-3 flex flex-wrap gap-10 justify-evenly py-5">
            {
              paginas?.map((pagina: PaginasInterface, index: number) => {
                return (
                  <div className="flex flex-wrap gap-2" key={index}>
                    <input type="checkbox" name="seccion" id={pagina.nombre} value={pagina.id} checked={selectedValues.includes(pagina.id)} onChange={handleCheckboxChange} className="w-6" />
                    <label htmlFor={pagina.nombre}>{toTitleCase(pagina.nombre)}</label>
                  </div>
                )
              })
            }
          </section>
          <Errores errores={errores?.errors?.paginas} />
        </div>
      </div>
      <div className="flex gap-3 justify-center mt-5">
        {onCancel && (
          <button type="button" onClick={onCancel} className="px-5 py-2 rounded-main bg-gray-300 hover:bg-gray-400 transition-colors">Cancelar</button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="flex justify-center rounded-main bg-secundario-main text-white-main py-2 px-5 transition-all duration-200 ease-out hover:bg-secundario-500 disabled:opacity-60"
        >
          Editar Rol
        </button>
      </div>
    </form>
  );
}
