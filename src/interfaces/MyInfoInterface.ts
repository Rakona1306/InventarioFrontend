import { Permiso } from "./Permisos"

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Me {
  permisos: Permiso[]
  usuario: Usuario
}

interface Usuario {
  id: number
  nombres: string
  apellidos: string
  edad: number
  dni: string
  email: string
  id_role: number
  rol: string
}

export interface Roles {
  id: number
  name: string
  created_at: string
  updated_at: string
  list_paginas: Pagina[]
}

export interface Pagina {
  id: number
  nombre?: string
  created_at?: string
  updated_at?: string
  pivot?: Pivot
}

export interface Pivot {
  id_rol: number
  id_pagina: number
}