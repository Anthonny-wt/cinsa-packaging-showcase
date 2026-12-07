import { ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  onSelectCategory?: (category: 'botellas-pet') => void;
  floating?: boolean;
}

export function ProductCard({ onSelectCategory, floating = true }: ProductCardProps) {
  const handleClick = () => {
    onSelectCategory?.('botellas-pet');
    const el = document.getElementById('productos');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <article
      className={
        floating
          ? 'group animate-slide-in-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] cursor-pointer'
          : 'group transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] cursor-pointer'
      }
      style={
        floating
          ? {
              width: 'clamp(170px, 15vw, 260px)',
              animationDelay: '0.68s',
            }
          : undefined
      }
      onClick={handleClick}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[18px] bg-[#E8E4D9] shadow-md shadow-[#203C33]/10 ring-1 ring-[#203C33]/8">
        <img
          src="/images/pet-bottle-card.jpg"
          alt="Botellas PET transparentes CINSA"
          width={800}
          height={800}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex items-start justify-between gap-2.5">
        <div>
          <h2 className="font-editorial text-lg lg:text-xl font-semibold text-[#203C33] leading-tight">
            Botellas PET
          </h2>
          <p className="mt-0.5 text-[11px] lg:text-xs text-[#53685A] leading-snug">
            Soluciones versátiles para diferentes industrias.
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          aria-label="Ver categoría Botellas PET"
          className="shrink-0 mt-0.5 flex h-8 w-8 lg:h-9 lg:w-9 items-center justify-center rounded-full bg-[#203C33] text-[#F2EFE7] transition-all duration-300 group-hover:bg-[#CDA45D] group-hover:text-[#203C33] group-hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#203C33]"
        >
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
