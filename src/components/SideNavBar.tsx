"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  LayoutDashboard,
  QrCode,
  GraduationCap,
  Calendar,
  Wallet,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: QrCode, label: "Mi QR", href: "/qr" },
  { icon: GraduationCap, label: "E-Learning", href: "/cursos" },
  { icon: Calendar, label: "Agendamiento", href: "/agendamiento" },
  { icon: Wallet, label: "Finanzas", href: "/finanzas" },
]

export default function SideNavBar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname() // <-- Detecta la URL actual automáticamente

  return (
    <aside
      className={`h-screen bg-[#15477A] text-white transition-all duration-300 flex flex-col shadow-xl ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo */}
      <div className="flex h-20 items-center justify-center border-b border-white/10 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F39200]">
            <span className="text-xl font-bold text-white">F</span>
          </div>
          {!collapsed && (
            <span className="text-2xl font-bold tracking-tight text-white">
              FUTPLAY
            </span>
          )}
        </div>
      </div>

      {/* Navegación */}
      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href // <-- Verifica si el link coincide con la URL

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#F39200] text-white" // Color naranja cuando está activo
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? "text-white" : ""}`} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Botón Colapsar */}
      <div className="border-t border-white/10 p-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <>
              <ChevronLeft className="h-5 w-5" />
              <span>Colapsar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}