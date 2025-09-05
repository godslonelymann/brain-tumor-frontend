'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, ScanLine, FileText, BarChart3 } from 'lucide-react' // icons

// Map labels to icons
const icons = {
  'New Scan': <ScanLine className="w-5 h-5" />,
  'Tumor Details': <FileText className="w-5 h-5" />,
  'Model Insights': <BarChart3 className="w-5 h-5" />,
}

function Item({ href, label }) {
  const pathname = usePathname()
  const active = pathname === href

  return (
    <Link
      href={href}
      className={`w-full text-left flex items-center  px-2 py-2 select-none group/row hover:bg-zinc-50 ${
        active ? 'bg-zinc-100' : 'group-hover:hover:bg-zinc-5'
      }`}
    >
      {/* Icon instead of text slice */}
      <div className="w-15 h-10  px-5 flex items-center justify-center">
        {icons[label]}
      </div>
      <div
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap px-2 rounded-md"
      >
        {label}
      </div>
    </Link>
  )
}

export default function Sidebar() {
  return (
    <aside className="group relative bg-white border-r border-zinc-200 w-20 hover:w-56 transition-[width] duration-300 overflow-hidden">
      <div className="h-16 flex items-center justify-center border-b border-zinc-200">
        <span className="font-semibold tracking-wide">🧠</span>
      </div>
      <nav className=" text-sm">
        <Item href="/new-scan" label="New Scan" />
        <Item href="/tumor-details" label="Tumor Details" />
        <Item href="/model-insights" label="Model Insights" />
      </nav>
    </aside>
  )
}
