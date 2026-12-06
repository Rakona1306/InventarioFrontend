"use client";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { InputForm } from "../../form/InputForm";
import { PaginasInterface } from "@/interfaces/PaginasInterface";
import { RolErrorResponse } from "@/interfaces/RolInterface";
import { RolSchema } from "@/schemas/RolSchemas";
import { toTitleCase } from "../../../logic/parseToTitle";
import { AxiosError } from "axios";
import { apiAuth } from "../../../fonts/helper/global";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Errores from "../../form/Errores";

export default function AgregarRol({ onCancel }: { onCancel?: () => void }) {

  const [paginas, setPaginas] = useState<PaginasInterface[]>([])

  // logica para guardar los permisos
  const [selectedValues, setSelectedValues] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [errores, setErrores] = useState<RolErrorResponse | null>(null);
  const router = useRouter()

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value); // Convertir a número
    const isChecked = event.target.checked;

    setSelectedValues((prev) =>
      isChecked ? [...prev, value] : prev.filter((item) => item !== value)
    );
    console.log(selectedValues)
  };
  const {
    handleSubmit,
    handleBlur,
    handleChange,
    errors,
    values,
    touched,
    setValues,
    isSubmitting,
  } = useFormik({
    initialValues: {
      nombre: "",
    },
    validationSchema: RolSchema,
    onSubmit: async (values) => {
      if (loading) return
      setLoading(true)
      setErrores(null)
      try {
        await apiAuth.post('/roles', {
          nombre: values.nombre,
          paginas: selectedValues,
        })
        toast.success('Rol creado correctamente')
        window.location.reload()
      } catch (error) {
        if (error instanceof AxiosError) {
          if (error.response?.status === 401) {
            router.push('/login')
            return
          }
          setErrores(error.response?.data)
          toast.error(error.response?.data?.message || error.response?.data?.error || 'Hubo un error creando el rol')
        } else {
          toast.error('Hubo un error creando el rol')
        }
        console.log(error)
      } finally {
        setLoading(false)
      }
    },
  });

  useEffect(() => {
    if (errors && isSubmitting) {
      const firstErrorKey = Object.keys(errors)[0];
      const firstErrorElement = document.getElementsByName(firstErrorKey)[0];
      if (firstErrorElement) {
        firstErrorElement.focus();
      }
    }
  }, [touched, errors, isSubmitting]);

  useEffect(() => {
    setValues({
      nombre: "",
    });
  }, [setValues]);

  const getPaginas = async () => {
    try {
      const response = await apiAuth.get(`/paginas`, { params: { limite: 500 } })

      if (response.status === 401) {
        router.push('/login')
      }
      if (response.status !== 200) {
        throw new Error('Error al obtener las paginas');
      }
      setPaginas(response.data.data)
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.status === 401) {
          router.push('/login')
        }
        console.log(error.response?.data)
        
      }
      toast.error('Hubo un error al recibir las paginas')
      console.log(error);
    }
  }

  useEffect(() => {
    getPaginas()
  }, [])

  return (
    <form className="mx-auto p-6 bg-white-main rounded-xl shadow" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-semibold text-center mb-6">Agregar Nuevo Rol</h2>
      <div className="w-full space-y-3">
        <div className="w-full">
          <InputForm
            id="name"
            label="Nombres"
            name="nombre"
            placeholder="Escribe el nombre del rol"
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
          className="flex justify-center rounded-main bg-secundario-main text-white-main py-2 px-5 transition-all duration-200 ease-out hover:bg-secundario-500"
        >
          Ingresar Nuevo Rol
        </button>
      </div>
    </form>
  );
}
