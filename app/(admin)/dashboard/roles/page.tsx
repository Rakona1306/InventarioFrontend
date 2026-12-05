'use server'

import { RolesResponse } from "@/interfaces/RolInterface"
import { getServerSideProps } from "@/logic/getServerSideProps"
import RolesPagina from "../../../../components/modal/roles/RolesPagina"

type Props = {
  searchParams: Promise<{ page?: string; buscar?: string }>
}

export default async function RolesPage({ searchParams }: Props) {
  const params = await searchParams
  const page = params.page || '1'
  const buscar = params.buscar || ''

  const query = new URLSearchParams({ page, limit: '10', buscar })
  const data: RolesResponse = await getServerSideProps(`roles?${query.toString()}`)

  return <RolesPagina rolesData={data} />
}
