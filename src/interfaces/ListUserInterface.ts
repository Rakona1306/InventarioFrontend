import { Usuario } from "./Usuario";

export interface ListUserInterface {
  id: number;
  nombres: string;
  apellidos: string;
  telefono: string;
  email: string;
  dni: string;
  edad: number;
  rol: string;
  id_role: number;
  created_at: Date
  updated_at: Date
}

export interface UsersResponse {
  usuarios: Usuario[];
  pagination: { 
    page: number;
    totalPages: number;
    limit: number;
    total: number;
  }
}

export interface UserResponse {
  user: ListUserInterface;
}

export interface UsersPaginate {
  currentPage: number
}

export interface UsersPaginateActions {
  setUsersPaginate: (currentPage: number) => void;
}

export interface UserErrorInterface {
  nombres: string[]
  apellidos: string[]
  celular: string[]
  email: string[]
  dni: string[]
  edad: string[]
  id_roles: string[]
  contraseña: string[]
}