import React, { useEffect, useState } from "react";
import { InputForm } from "../../form/InputForm";
import { ListUserInterface, UserErrorInterface } from "@/interfaces/ListUserInterface";
import { useFormik } from "formik";
import { RolInterface } from "@/interfaces/RolInterface";
import { AxiosError } from "axios";
import { toast } from "sonner";
import { apiAuth } from "../../../fonts/helper/global";
import { useAdmin } from "../../../context/AdminContext";
import Errores from "../../form/Errores";
import { useRouter } from "next/navigation";
import * as Yup from "yup";
import { CreateUserSchema } from "@/schemas/UsuarioSchema";
import { mensajeError } from "../../crud/CrudPagina";

// Igual que crear, pero la contraseña es opcional (si se llena se cambia vía PUT /usuarios/{id}/contrasenia)
const EditUserSchema = CreateUserSchema.shape({
  contrasenia: Yup.string().min(8, "Mínimo 8 caracteres"),
})

export const EditarUsuario = ({ usuario, setUsuarios }: { usuario: ListUserInterface, setUsuarios: React.Dispatch<React.SetStateAction<ListUserInterface[]>> }) => {
  const [id] = useState(usuario.id)
  const { closeModal } = useAdmin()
  const router = useRouter()
  const [roles, setRoles] = useState<RolInterface[]>([])
  const [errores, setErrores] = useState<UserErrorInterface | null>(null)

  const getRoles = async () => {
    try {
      const response = await apiAuth.get(`/roles`)
      
      if (response.status === 401) {
        router.push('/login')
      }
      if (response.status !== 200) {
        throw new Error('Error al obtener los roles');
      }
      setRoles(response.data)
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.status === 401) {
          router.push('/login')
        }
      }
      toast.error('Hubo un error al recibir los roles')
      console.log(error);
      throw new Error('Error al obtener los roles');
    }
  }

  const [loading, setLoading] = useState(false)
  const {
    handleSubmit,
    handleChange,
    errors,
    values,
    setValues,
    touched,
    handleBlur,
    isSubmitting,
  } = useFormik({
    initialValues: {
      nombres: "",
      apellidos: "",
      telefono: "",
      email: "",
      id_role: 0,
      contrasenia: "",
      edad: 0,
      dni: "",
    },
    validationSchema: EditUserSchema,
    onSubmit: async (values) => {
      if (loading) return
      setLoading(true)
      setErrores(null)
      try {
        const { contrasenia, ...datos } = values
        const response = await apiAuth.put(`/usuarios/${id}`, { ...datos, dni: String(datos.dni), edad: datos.edad || null })
        if (contrasenia) await apiAuth.put(`/usuarios/${id}/contrasenia`, { password: contrasenia })
        toast.success('Usuario Actualizado Correctamente!')
        setUsuarios(prevState => prevState.map((user: ListUserInterface) =>
          user.id === id ? response.data.usuario : user
        ))
        closeModal()
      } catch (error) {
        if (error instanceof AxiosError) setErrores(error.response?.data?.errors ?? null)
        console.log(error)
        toast.error(mensajeError(error, 'Hubo un error actualizando el usuario'))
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
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      telefono: usuario.telefono || '',
      email: usuario.email,
      id_role: Number(usuario.id_role) || 0,
      dni: usuario.dni,
      edad: usuario.edad,
      contrasenia: ''
    });
  }, [setValues, usuario]);

  useEffect(() => {
    getRoles()
  }, [])

  return (
    <form className="mx-auto p-6 " onSubmit={handleSubmit}>
      <h2 className="text-2xl font-semibold text-center mb-6">
        Editar usuario
      </h2>

      <div className="w-full space-y-3">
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
            <Errores errores={errores?.nombres} />
            {touched.nombres && errors.nombres && <span className="text-red-500">* {errors.nombres}</span>}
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
            <Errores errores={errores?.apellidos} />
            {touched.apellidos && errors.apellidos && <span className="text-red-500">* {errors.apellidos}</span>}
          </div>
        </div>
        <div className="w-full flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-1/2">
            <InputForm
              id="celular"
              label="Celular"
              name="telefono"
              placeholder="Escribe el celular"
              type="text"
              value={values.telefono}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={errores?.celular} />
            {touched.telefono && errors.telefono && <span className="text-red-500">* {errors.telefono}</span>}
          </div>
          <div className="w-full lg:w-1/2 flex flex-col lg:flex-row gap-4">
            <div className="w-full lg:w-full">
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
              <Errores errores={errores?.edad} />
            {touched.edad && errors.edad && <span className="text-red-500">* {errors.edad}</span>}
            </div>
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
            <Errores errores={errores?.email} />
            {touched.email && errors.email && <span className="text-red-500">* {errors.email}</span>}
          </div>
          <div className="w-full lg:w-1/2">
            <InputForm
              id="password"
              label="Nueva contraseña (opcional)"
              name="contrasenia"
              placeholder="Dejar vacío para no cambiarla"
              type="password"
              value={values.contrasenia}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <Errores errores={errores?.contraseña} />
            {touched.contrasenia && errors.contrasenia && <span className="text-red-500">* {errors.contrasenia}</span>}
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-4">


          <div className="w-full lg:w-1/2">
            <div className="mb-4">
              <label htmlFor="rol" className="block text-sm text-black-900">
                Rol
              </label>
              <select
                id="rol"
                name="id_role"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.id_role}
                className="mt-1 block w-full px-4 py-2.5 border-2 rounded-main shadow-sm focus:outline-none focus:border-secundario-300"
              >
                {
                  roles?.map((rol: RolInterface) => {
                    return (
                      <option value={rol.id} key={rol.id} > {rol.nombre} </option>
                    )
                  })
                }
              </select>
              <Errores errores={errores?.id_roles} />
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
            <Errores errores={errores?.dni} />
            {touched.dni && errors.dni && <span className="text-red-500">* {errors.dni}</span>}
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full flex justify-center rounded-main mt-5 bg-secundario-main text-white-main py-2 px-5 transition-all duration-200 ease-out hover:bg-secundario-500"
      >
        Editar usuario
      </button>
    </form>
  );
};
