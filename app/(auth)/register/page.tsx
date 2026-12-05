'use client'

import Link from "next/link"
import axios from "axios"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { apiURL } from "../../../fonts/helper/global"
import { FormularioRecurso } from "../../../components/crud/CrudPagina"
import { RegisterSchema } from "@/schemas/RecursosSchemas"
import { LoginResponse } from "@/interfaces/Api"

// POST /register — el rol lo asigna el backend (no se elige aquí)
export default function RegisterPage() {
  const router = useRouter()
  return (
    <div className="flex justify-center items-center min-h-screen bg-black-main py-8">
      <div className="w-full max-w-2xl bg-white-main p-8 rounded-lg shadow-lg space-y-4">
        <h2 className="text-2xl font-bold text-center">Crear cuenta</h2>
        <FormularioRecurso
          campos={[
            { name: 'nombres', label: 'Nombres' }, { name: 'apellidos', label: 'Apellidos' },
            { name: 'dni', label: 'DNI' }, { name: 'edad', label: 'Edad', type: 'number' },
            { name: 'celular', label: 'Celular' }, { name: 'email', label: 'Email', type: 'email' },
            { name: 'password', label: 'Contraseña', type: 'password' },
            { name: 'password_confirmation', label: 'Confirmar contraseña', type: 'password' },
          ]}
          schema={RegisterSchema}
          textoBoton="Registrarme"
          onSubmit={async (v) => {
            const { data } = await axios.post<LoginResponse>(`${apiURL}/register`, v, { withCredentials: true })
            localStorage.setItem('token', data.access_token)
            toast.success('Cuenta creada')
            router.push('/dashboard')
          }}
        />
        <p className="text-center text-sm">¿Ya tienes cuenta? <Link href="/login" className="text-orange-700 underline">Inicia sesión</Link></p>
      </div>
    </div>
  )
}
