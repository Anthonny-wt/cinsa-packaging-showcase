import { X, ArrowRight } from 'lucide-react';
import { CinsaLogo } from './CinsaLogo';
import { NAV_ITEMS } from './Header';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden bg-[#203C33]/50 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <aside
        aria-label="Menú móvil"
        className="ml-auto flex h-full w-[82%] max-w-xs flex-col justify-between bg-[#F2EFE7] p-6 shadow-2xl animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#203C33]/12">
            <CinsaLogo className="w-[125px] h-[34px]" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar menú"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#203C33]/30 text-[#203C33]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="font-editorial text-2xl font-medium text-[#203C33] hover:text-[#CDA45D] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#203C33]/12">
          <p className="text-xs text-[#53685A] leading-relaxed">
            Soluciones en envases PET, frascos y empaques industriales para tu marca.
          </p>
          <a
            href="#contacto"
            onClick={onClose}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#203C33] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F2EFE7]"
          >
            <span>Solicitar asesoría</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </aside>
    </div>
  );
}
