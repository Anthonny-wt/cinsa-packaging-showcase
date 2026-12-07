import { ArrowRight } from 'lucide-react';

interface ProductOverlayProps {
  variant: 'left' | 'center' | 'right';
  onExplore?: () => void;
}

export function ProductOverlay({ variant, onExplore }: ProductOverlayProps) {
  if (variant === 'left') {
    return (
      <div
        className="absolute inset-x-0 bottom-0 p-5 lg:p-8 bg-gradient-to-t from-[#203C33]/85 via-[#203C33]/45 to-transparent text-white animate-fade-up"
        style={{ animationDelay: '1.15s' }}
      >
        <p className="font-editorial text-2xl lg:text-3xl font-medium tracking-[-0.01em] leading-tight text-[#F2EFE7]">
          Soluciones para cada industria
        </p>
        <p className="mt-1.5 text-xs lg:text-[13px] text-[#E8E4D9]/90 max-w-[240px] leading-relaxed">
          Botellas PET de alta claridad en múltiples capacidades y formatos.
        </p>
      </div>
    );
  }

  if (variant === 'center') {
    return (
      <div
        className="absolute inset-x-0 bottom-0 p-6 lg:p-10 bg-gradient-to-t from-[#203C33]/90 via-[#203C33]/55 to-transparent text-white text-center flex flex-col items-center animate-fade-up"
        style={{ animationDelay: '1.2s' }}
      >
        <h2 className="font-editorial text-2xl md:text-3xl lg:text-[38px] font-medium leading-[1.05] text-[#FFFFFF]">
          Soluciones para cada producto
        </h2>
        <p className="mt-2.5 text-xs lg:text-sm text-[#F2EFE7]/90 max-w-md leading-relaxed">
          Descubre nuestra variedad de envases y empaques diseñados para responder a diferentes necesidades.
        </p>
        <a
          href="#productos"
          onClick={onExplore}
          className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#CDA45D] hover:bg-[#d8b371] text-[#203C33] font-semibold text-xs tracking-[0.14em] uppercase px-6 py-3.5 transition-all duration-300 hover:scale-[1.04] shadow-lg shadow-[#203C33]/25 animate-scale-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          style={{ animationDelay: '1.4s' }}
        >
          <span>EXPLORAR PRODUCTOS</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div
      className="absolute inset-x-0 bottom-0 p-5 lg:p-8 bg-gradient-to-t from-[#203C33]/85 via-[#203C33]/45 to-transparent text-white animate-fade-up"
      style={{ animationDelay: '1.25s' }}
    >
      <p className="text-[11px] lg:text-xs font-semibold tracking-[0.2em] uppercase text-[#CDA45D]">
        CALIDAD Y VERSATILIDAD
      </p>
      <p className="mt-2 font-editorial text-xl lg:text-2xl font-medium leading-snug text-[#F2EFE7] max-w-[260px]">
        Envases que combinan funcionalidad, presentación y diseño.
      </p>
    </div>
  );
}
