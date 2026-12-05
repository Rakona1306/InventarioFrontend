export interface Permiso {
  id_pagina: number
  id_rol: number
  ruta: string
  pagina: string
  puede_ver: boolean
  puede_crear: boolean
  puede_editar: boolean
  puede_eliminar: boolean
}