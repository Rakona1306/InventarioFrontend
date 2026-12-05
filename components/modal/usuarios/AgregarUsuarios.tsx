import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { InputForm } from "../../form/InputForm";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { apiAuth } from "../../../fonts/helper/global";
import { useAdmin } from "../../../context/AdminContext";
import { RolInterface } from "@/interfaces/RolInterface";
import { CreateUserSchema } from "@/schemas/UsuarioSchema";
import Errores from "../../form/Errores";

export const AgregarUsuarios = () => {
  const { closeModal } = useAdmin()
  const [roles, setRoles] = useState<RolInterface[]>([])
  const [errores, setErrores] = useState<Record<string, string[]> | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    handleSubmit,
    handleChange,
    handleBlur,
    values,
    errors,
    touched,
  } = useFormik({
    initialValues: {
      nombres: "",
      apellidos: "",
      telefono: "",
      edad: "",
      email: "",
      contrasenia: "",
      id_role: 0,
      dni: "",
    },
    validationSchema: CreateUserSchema,
    onSubmit: async (values) => {
      if (loading) return
      setLoading(true)
      try {
        const newUser = {
          nombres: values.nombres,
          apellidos: values.apellidos,
          edad: values.edad === "" ? null : Number(values.edad),
          telefono: values.telefono || null,
          dni: values.dni,
          email: values.email,
          contrasenia: values.contrasenia,
          id_role: Number(values.id_role),
        }
        const response = await apiAuth.post('usuarios', newUser)
        if (response.status === 201 || response.status === 200) {
          toast.success('Usuario Creado Correctamente!')
          window.location.reload()
          closeModal()
        }
        return response.data
      } catch (error) {
        if (error instanceof AxiosError) {
          if (error.status === 401) {
            window.location.href = '/login'
          }
          setErrores(error.response?.data?.errors ?? null)
        }
        toast.error('Hubo un error agregando el nuevo usuario!')
        console.log(error)
      } finally {
        setLoading(false)
      }
    },
  });

  const getRoles = async () => {
    try {
      const response = await apiAuth.get(`/roles`)

      if (response.status === 401) {
        window.location.href = '/login'
      }
      if (response.status !== 200) {
        throw new Error('Error al obtener los roles');
      }
      setRoles(response.data)
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.status === 401) {
          window.location.href = '/login'
        }
      }
      toast.error('Hubo un error al recibir los roles')
      console.log(error);
      throw new Error('Error al obtener los roles');
    }
  }

  useEffect(() => {
    getRoles()
  }, [])

  return (
    <form className="mx-auto p-6" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-semibold text-center mb-6">
        Agregar usuario
      </h2>

      <div className="flex flex-col gap-4">
        <div className="w-full flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/2">
            <InputForm
              id="nombres"
              label="Nombres"
              name="nombres"
              placeholder="Escribe los nombres"
              type="text"
              value={values.nombres}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={(touched.nombres && errors.nombres ? [errors.nombres] : errores?.nombres)} />
          </div>
          <div className="w-full lg:w-1/2">
            <InputForm
              id="apellidos"
              label="Apellidos"
              name="apellidos"
              placeholder="Escribe los apellidos"
              type="text"
              value={values.apellidos}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={(touched.apellidos && errors.apellidos ? [errors.apellidos] : errores?.apellidos)} />
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/2">
            <InputForm
              id="telefono"
              label="Celular"
              name="telefono"
              placeholder="Escribe el celular"
              type="text"
              value={values.telefono}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={(touched.telefono && errors.telefono ? [errors.telefono] : errores?.telefono)} />
          </div>
          <div className="w-full lg:w-1/2">
            <InputForm
              id="edad"
              label="Edad"
              name="edad"
              placeholder="Escribe la edad"
              type="number"
              value={values.edad}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={(touched.edad && errors.edad ? [errors.edad] : errores?.edad)} />
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/2">
            <InputForm
              id="email"
              label="Email"
              name="email"
              placeholder="Escribe el email"
              type="email"
              value={values.email}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={(touched.email && errors.email ? [errors.email] : errores?.email)} />
          </div>
          <div className="w-full lg:w-1/2">
            <InputForm
              id="contrasenia"
              label="Contraseña"
              name="contrasenia"
              placeholder="Escribe la contraseña"
              type="password"
              value={values.contrasenia}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={(touched.contrasenia && errors.contrasenia ? [errors.contrasenia] : errores?.contrasenia)} />
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/2">
            <div className="mb-4">
              <label htmlFor="id_role" className="block text-sm text-black-900">
                Rol
              </label>
              <select
                id="id_role"
                name="id_role"
                className="mt-1 block w-full px-4 py-2.5 border-2 rounded-main shadow-sm focus:outline-none focus:border-secundario-300"
                value={values.id_role}
                onBlur={handleBlur}
                onChange={handleChange}
              >
                <option value={0} disabled>Seleccioné el Rol</option>
                {
                  roles?.map((item) => (
                    <option value={item.id} key={item.id}>{item.nombre}</option>
                  ))
                }
              </select>
              <Errores errores={(touched.id_role && errors.id_role ? [errors.id_role] : errores?.id_role)} />
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <InputForm
              id="dni"
              label="DNI o Pasaporte"
              name="dni"
              placeholder="Escribe el dni"
              type="text"
              className="appearance-none"
              value={values.dni}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={(touched.dni && errors.dni ? [errors.dni] : errores?.dni)} />
          </div>
        </div>
      </div>

      <input
        type="submit"
        className="w-full flex justify-center rounded-main mt-5 bg-secundario-main text-white-main py-2 px-5 transition-all duration-200 ease-out hover:bg-secundario-500"
        value="Agregar Usuario"
      />
    </form>
  );
};
