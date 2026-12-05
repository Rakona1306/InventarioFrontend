export interface RolInterface {
  id: number
  nombre: string
  total_usuarios?: number
  total_permisos?: number
  created_at?: Date
  updated_at?: Date
}

// Fila de permisos que devuelven sp_rol_obtener / sp_permiso_listar_por_rol
export interface PermisoRol {
  id: number
  id_pagina: number
  pagina: string
  ruta: string
  puede_ver: number
  puede_crear: number
  puede_editar: number
  puede_eliminar: number
}

// Respuesta de GET/POST/PUT /roles/{id}
export interface RolDetalle {
  rol: RolInterface
  permisos: PermisoRol[]
}

export interface RolesResponse {
  roles: RolInterface[];
  pagination: {
    page: number;
    totalPages: number;
    limit: number;
    total: number;
  }
}

// Errores: validación Laravel ({errors}) o reglas de negocio del SP ({error})
export interface RolErrorResponse {
  message?: string
  error?: string
  errors?: {
    nombre?: string[]
    paginas?: string[]
  }
}

export interface RolesPaginate {
  currentPage: number
}

export interface RolesPaginateActions {
  setRolesPaginate: (currentPage: number) => void;
}
