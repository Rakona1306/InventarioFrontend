import { RolInterface } from "@/interfaces/RolInterface";
import { FaKey } from "react-icons/fa6";
import { useAdmin } from "../../../context/AdminContext";
import EliminarRol from "./EliminarRol";
import EditarRoles from "./EditarRol";
import PermisosRol from "./PermisosRol";
import { AccionIcono, Columna, rutas, Tabla } from "../../tabla/Tabla";

const columnas: Columna[] = [
  { label: 'ID', key: 'id', tipo: 'num' },
  { label: 'Nombre', key: 'nombre', href: (r) => rutas.rol(r.id) },
  { label: 'Usuarios', key: 'total_usuarios', tipo: 'num' },
  { label: 'Páginas', key: 'total_permisos', tipo: 'num' },
]

export default function ListRoles({ roles }: { roles: RolInterface[] }) {
  const { setModalContent, openModal } = useAdmin();
  const abrir = (c: React.ReactNode) => { setModalContent(c); openModal() }

  return (
    <Tabla
      columnas={columnas}
      filas={roles}
      vacio="No hay roles"
      verHref={(r) => rutas.rol(r.id)}
      acciones={(r) => (
        <>
          <AccionIcono tipo="editar" onClick={() => abrir(<EditarRoles rol={r as RolInterface} />)} />
          <AccionIcono tipo="eliminar" onClick={() => abrir(<EliminarRol id={r.id} />)} />
          <button type="button" title="Permisos por acción" aria-label="Permisos por acción" className="text-orange-600"
            onClick={() => abrir(<PermisosRol rol={r as RolInterface} />)}>
            <FaKey />
          </button>
        </>
      )}
    />
  );
}
