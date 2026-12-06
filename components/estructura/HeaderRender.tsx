'use client'

import { ReactNode, useEffect, useState } from "react"
import Link from "next/link"
import { HiMenu } from "react-icons/hi"
import { Me } from "@/interfaces/MyInfoInterface"
import { FaPowerOff, FaChevronDown, FaUsersGear, FaBoxesStacked, FaHouse, FaUsers, FaFileLines, FaWarehouse, FaTag, FaTags, FaRulerCombined, FaListUl, FaTruck, FaLocationDot, FaChartLine, FaChartPie } from "react-icons/fa6";
import { reportes } from "../reportes/reportes";
import { BsAwardFill } from "react-icons/bs";
import { GiFruitBowl } from "react-icons/gi";
import { TbCategoryFilled } from "react-icons/tb";
import { AiFillBank } from "react-icons/ai";
import { apiURL } from "../../fonts/helper/global";
import { usePathname, useRouter } from "next/navigation";
import { Permiso } from "@/interfaces/Permisos";

// Agrupación del menú. Cada enlace solo aparece si el usuario tiene permiso sobre su página (backend: page:XXX).
type Enlace = { pagina: string; href: string; label: string; icon: ReactNode }
const GRUPOS: { label: string; icon: ReactNode; enlaces: Enlace[] }[] = [
  { label: 'Organización', icon: <FaUsersGear />, enlaces: [
    { pagina: 'USUARIOS', href: '/dashboard/usuarios', label: 'Usuarios', icon: <FaUsers /> },
    { pagina: 'ROLES', href: '/dashboard/roles', label: 'Roles', icon: <BsAwardFill /> },
  ] },
  { label: 'Inventario', icon: <FaBoxesStacked />, enlaces: [
    { pagina: 'PRODUCTOS', href: '/dashboard/productos', label: 'Productos', icon: <GiFruitBowl /> },
    { pagina: 'PRODUCTOS', href: '/dashboard/stock', label: 'Stock', icon: <FaWarehouse /> },
  ] },
  { label: 'Catálogos', icon: <TbCategoryFilled />, enlaces: [
    { pagina: 'CATALOGOS', href: '/dashboard/categorias', label: 'Categorías', icon: <TbCategoryFilled /> },
    { pagina: 'CATALOGOS', href: '/dashboard/marcas', label: 'Marcas', icon: <FaTag /> },
    { pagina: 'CATALOGOS', href: '/dashboard/unidades-medida', label: 'Unidades', icon: <FaRulerCombined /> },
    { pagina: 'CATALOGOS', href: '/dashboard/atributos', label: 'Atributos', icon: <FaTags /> },
    { pagina: 'CATALOGOS', href: '/dashboard/atributo-valores', label: 'Valores de atributo', icon: <FaListUl /> },
  ] },
  { label: 'Maestros', icon: <AiFillBank />, enlaces: [
    { pagina: 'MAESTROS', href: '/dashboard/proveedores', label: 'Proveedores', icon: <FaTruck /> },
    { pagina: 'MAESTROS', href: '/dashboard/almacenes', label: 'Almacenes', icon: <FaWarehouse /> },
    { pagina: 'MAESTROS', href: '/dashboard/ubicaciones', label: 'Ubicaciones', icon: <FaLocationDot /> },
  ] },
  { label: 'Reportes', icon: <FaChartLine />, enlaces: [
    { pagina: 'REPORTES', href: '/dashboard/reportes', label: 'Resumen', icon: <FaChartPie /> },
    ...reportes.map((r) => ({ pagina: 'REPORTES', href: `/dashboard/reportes/${r.slug}`, label: r.titulo, icon: <FaFileLines /> })),
  ] },
]

function MenuGroup({ label, icon, enlaces, onNavigate }: { label: string; icon: ReactNode; enlaces: Enlace[]; onNavigate?: () => void }) {
  const pathname = usePathname()
  const esActivo = (href: string) => pathname === href || (href !== '/dashboard/reportes' && pathname.startsWith(`${href}/`))
  const activo = enlaces.some((e) => esActivo(e.href))
  const [open, setOpen] = useState(activo)

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`w-full flex items-center justify-between px-8 py-4 transition-colors duration-300 hover:bg-white/5 ${activo ? 'text-orange-400' : 'text-white-main'}`}
      >
        <span className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <span className="text-lg font-bold">{label}</span>
        </span>
        <FaChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <ul className="overflow-hidden">
          {enlaces.map((e) => (
            <li key={e.href} className="group">
              <Link
                href={e.href}
                onClick={onNavigate}
                className={`w-full flex items-center gap-3 group-hover:gap-5 px-12 py-4 transition-all duration-500 ${esActivo(e.href) ? 'bg-gray-100 text-black-900' : 'bg-transparent'}`}
              >
                <span className={`text-2xl ${esActivo(e.href) ? 'text-red-600' : ''}`}>{e.icon}</span>
                <p className="text-lg font-bold">{e.label}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export function SectionsRender({ me }: { me: Me }) {
  const [openMenu, setOpenMenu] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const handlerMenu = () => {
    setOpenMenu(!openMenu)
  }

  const logout = () => {
    fetch(`${apiURL}/logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      credentials: 'include'
    })
    router.push('/login')
  }

  useEffect(() => {
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        if (openMenu == false) return
        setOpenMenu(false)
      }
    })
  })

  const permitidas = me.permisos.filter((p: Permiso) => Number(p.puede_ver)).map((permiso: Permiso) => permiso.pagina)

  return (
    <>
      <button
        title={openMenu ? 'Cerrar menú' : 'Abrir menú'}
        type="button"
        className="fixed p-1 bg-slate-900 z-50 top-2 left-2 lg:hidden print:hidden"
        onClick={handlerMenu}
      >
        <HiMenu size={40} color="white" />
      </button>
      {openMenu && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={handlerMenu} />
      )}
      <div className={`print:hidden w-[280px] flex flex-col bg-menu h-full fixed top-0 left-0 z-40 lg:z-auto lg:static transition-transform duration-500 ${openMenu ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 overflow-y-auto`}>
        <ul className="mt-5 mb-5 text-white-main">
          <li>
            <Link
              href="/dashboard"
              onClick={handlerMenu}
              className={`w-full flex items-center gap-3 px-8 py-4 transition-colors duration-300 hover:bg-white/5 ${pathname === '/dashboard' ? 'text-orange-400' : 'text-white-main'}`}
            >
              <span className="text-2xl"><FaHouse /></span>
              <span className="text-lg font-bold">Inicio</span>
            </Link>
          </li>
          {
            GRUPOS
              .map((grupo) => ({ ...grupo, enlaces: grupo.enlaces.filter((e) => permitidas.includes(e.pagina)) }))
              .filter((grupo) => grupo.enlaces.length > 0)
              .map((grupo) => (
                <MenuGroup key={grupo.label} label={grupo.label} icon={grupo.icon} enlaces={grupo.enlaces} onNavigate={handlerMenu} />
              ))
          }
        </ul>
        <div
          onClick={logout}
          className="mt-auto shrink-0 h-[100px] w-full  text-white-main flex items-center ps-12 text-lg hover:ps-14 transition-all duration-300 cursor-pointer group"
        >
          <span className="group-hover:text-rojo_section duration-300 transition-all"><FaPowerOff /></span>
          <p className="text-white-main ml-2 font-bold">Cerrar Sesión</p>
        </div>
      </div>
    </>
  )
}
