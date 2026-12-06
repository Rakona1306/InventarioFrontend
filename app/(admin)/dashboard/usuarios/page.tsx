import { UsersResponse } from "@/interfaces/ListUserInterface"
import { getServerSideProps } from "@/logic/getServerSideProps"
import UsuariosPagina from "../../../../components/modal/usuarios/UsuariosPagina"

// Definimos el tipo de searchParams (compatible con Next.js 14 y 15)
type Props = {
  searchParams: Promise<{ page?: string; buscar?: string; id_role?: string }> | { page?: string; buscar?: string; id_role?: string }
}

export default async function UsuariosPage({ searchParams }: Props) {
  // 1. Resolvemos searchParams (necesario en Next.js 15, inocuo en Next.js 14)
  const params = await searchParams
  
  // 2. Obtenemos el valor de 'page' con un fallback a '1'
  const page = params.page || '1'
  const buscar = params.buscar || ''
  const id_role = params.id_role || ''


  const getParams = new URLSearchParams({
    page: page,
    limit: '10',
    buscar: buscar,
    id_role: id_role
  });
  
  // 3. Llamamos a tu función de datos
  const data: UsersResponse = await getServerSideProps(`usuarios?${getParams.toString()}`)
  const rolesData = await getServerSideProps(`roles`)
  const roles: { id: number, nombre: string }[] = Array.isArray(rolesData) ? rolesData : (rolesData?.roles || [])

  return (
    <>
      <UsuariosPagina usuariosData={data} roles={roles} buscar={buscar} idRole={id_role} />
    </>
  )
}