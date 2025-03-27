'use client'
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { InputForm } from "../../form/InputForm";
import { AxiosError } from "axios";
import { apiAuth } from "../../../fonts/helper/global";
import { toast } from "sonner";
import { useAdmin } from "../../../context/AdminContext";
import { useRouter } from "next/navigation";
import { ProveedorErrorInterface } from "@/interfaces/ProveedorInterface";
import Errores from "../../form/Errores";


export default function AgregarProveedor() {
  const router = useRouter()
  const { closeModal } = useAdmin()
  const [loading, setLoading] = useState(false)
  const [errores, setErrores] = useState<ProveedorErrorInterface | null>(null)

  const {
    handleBlur,
    handleChange,
    handleSubmit,
    values,
    errors,
    touched,
    isSubmitting,
    setValues,
  } = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      ruc: "",
      address: "",
    },
    onSubmit: async (values) => {
      if (loading) return
      setLoading(true)
      const newProveedor = {
        direccion: values.address,
        ruc: values.ruc,
        email: values.email,
        nombre: values.name,
        celular: values.phone
      }

      try {
        const response = await apiAuth.post('/proveedores', newProveedor)
        
        if (response.status === 401) {
          router.push('/login')
        }
        if (response.status !== 201) {
          throw new Error('Error');
        }
        if (response.status === 201) {
          toast.success('Proveedor Creado Correctamente')
          closeModal()
          window.location.reload()
        }
      } catch (error) {
        if (error instanceof AxiosError) {
          if (error.status === 401) {
            router.push('/login')
          }
          setErrores(error.response?.data)
        }
        toast.error('Hubo un error creando el proveedor')
        console.log(error);
        throw new Error('Error al crear el proveedor');
      } finally {
        setLoading(false)
      }
    },
  });

  useEffect(() => {
    setValues({
      name: "",
      phone: "",
      email: "",
      ruc: "",
      address: "",
    });
  }, [setValues]);

  useEffect(() => {
    if (errors && isSubmitting) {
      const firstErrorKey = Object.keys(errors)[0];
      const firstErrorElement = document.getElementsByName(firstErrorKey)[0];
      if (firstErrorElement) {
        firstErrorElement.focus();
      }
    }
  }, [touched, errors, isSubmitting]);

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-semibold text-center mb-6">
          Agregar Proveedor
        </h2>
        <div className="w-full space-y-3">
          <div className="w-full flex flex-wrap lg:flex-nowrap gap-4">
            <div className="w-full lg:w-1/2">
              <InputForm
                id="nombre"
                label="Nombre"
                name="name"
                placeholder="Escribe el nombre del nuevo proveedor"
                type="text"
                value={values.name}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              <Errores errores={errores?.nombre} />
            </div>
            <div className="w-full lg:w-1/2">
              <InputForm
                id="phone"
                label="Numero de Contacto"
                name="phone"
                placeholder="Escribe el numero del nuevo proveedor"
                type="text"
                value={values.phone}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              <Errores errores={errores?.celular} />
            </div>
          </div>
          <div className="w-full flex flex-wrap lg:flex-nowrap gap-4">
            <div className="w-full lg:w-1/2">
              <InputForm
                id="email"
                label="Email del proveedor"
                name="email"
                placeholder="Escribe el email del nuevo proveedor"
                type="text"
                value={values.email}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              <Errores errores={errores?.email} />
            </div>
            <div className="w-full lg:w-1/2">
              <InputForm
                id="ruc"
                label="Ruc del proveedor"
                name="ruc"
                placeholder="Escribe el ruc del nuevo proveedor"
                type="text"
                value={values.ruc}
                onBlur={handleBlur}
                onChange={handleChange}
              />
              <Errores errores={errores?.ruc} />
            </div>
          </div>
          <div className="w-full">
            <InputForm
              id="address"
              label="Ubicación del Proveedor"
              name="address"
              placeholder="Escribe la ubicación del nuevo proveedor"
              type="text"
              value={values.address}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={errores?.direccion} />
          </div>
        </div>
        <button
          type="submit"
          className="w-fit mx-auto flex justify-center rounded-main mt-5 bg-secundario-main text-white-main py-2 px-5 transition-all duration-200 ease-out hover:bg-secundario-500"
        >
          Agregar Proveedor
        </button>
      </form>
    </>
  );
}
