import { Search, Package, Mail, Menu } from 'lucide-react';
import { CinsaLogo } from './CinsaLogo';

export const NAV_ITEMS = [
  { label: 'INICIO', href: '#inicio' },
  { label: 'PRODUCTOS', href: '#productos' },
  { label: 'SOLUCIONES', href: '#soluciones' },
  { label: 'NOSOTROS', href: '#nosotros' },
  { label: 'CONTACTO', href: '#contacto' },
];

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenSearch, onOpenMobileMenu }: HeaderProps) {
  return (
    <header className="relative z-30 w-full px-5 md:px-8 lg:px-12 py-4 flex items-center justify-between">
      {/* Left: CINSA Logo */}
      <div className="animate-fade-in" style={{ animationDelay: '0.05s' }}>
        <CinsaLogo />
      </div>

      {/* Center: Navigation Links (md+) */}
      <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6 lg:gap-9">
        {NAV_ITEMS.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link-underline text-[12px] lg:text-[13px] font-medium tracking-[0.14em] uppercase text-[#203C33] hover:text-[#53685A] transition-colors animate-fade-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#203C33] rounded-xs"
            style={{ animationDelay: `${0.12 + idx * 0.055}s` }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Right: Three Minimalist Circular Controls (md+) */}
      <div
        className="hidden md:flex items-center gap-2.5 lg:gap-3 animate-fade-in"
        style={{ animationDelay: '0.35s' }}
      >
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Buscar envases y productos"
          title="Buscar productos"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#203C33]/35 text-[#203C33] transition-all duration-300 hover:bg-[#203C33] hover:text-[#F2EFE7] hover:border-[#203C33] hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203C33] cursor-pointer"
        >
          <Search className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <a
          href="#productos"
          aria-label="Explorar catálogo de productos"
          title="Catálogo de productos"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#203C33]/35 text-[#203C33] transition-all duration-300 hover:bg-[#203C33] hover:text-[#F2EFE7] hover:border-[#203C33] hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203C33]"
        >
          <Package className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />
        </a>

        <a
          href="#contacto"
          aria-label="Ir a contacto comercial"
          title="Contacto"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#203C33]/35 text-[#203C33] transition-all duration-300 hover:bg-[#203C33] hover:text-[#F2EFE7] hover:border-[#203C33] hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203C33]"
        >
          <Mail className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      {/* Mobile compact menu button */}
      <div className="flex md:hidden items-center gap-2">
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Buscar envases"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#203C33]/30 text-[#203C33]"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Abrir menú de navegación"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#203C33] text-[#F2EFE7]"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
