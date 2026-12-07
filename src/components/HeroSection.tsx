import { ArrowRight } from 'lucide-react';
import { Header } from './Header';
import { MainHeadline } from './MainHeadline';
import { ProductCard } from './ProductCard';
import { VideoCard } from './VideoCard';
import { ProductGallery } from './ProductGallery';

interface HeroSectionProps {
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
  onOpenVideo: () => void;
  onSelectCategory: (category: 'todos' | 'botellas-pet' | 'frascos-alimentos' | 'envases-industriales' | 'tapas-cierres') => void;
}

export function HeroSection({
  onOpenSearch,
  onOpenMobileMenu,
  onOpenVideo,
  onSelectCategory,
}: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative w-full bg-[#F2EFE7] md:h-[100svh] md:min-h-[700px] md:overflow-hidden flex flex-col"
    >
      {/* Subtle warm editorial backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(232,228,217,0.85)_0%,_rgba(242,239,231,0)_65%)]"
      />

      <Header onOpenSearch={onOpenSearch} onOpenMobileMenu={onOpenMobileMenu} />

      {/* ===================================================
          DESKTOP & TABLET COMPOSITION (md+)
         =================================================== */}
      <div className="hidden md:flex relative flex-1 flex-col items-center">
        {/* Upper-center main editorial headline */}
        <div className="relative z-20 mt-4 lg:mt-6 px-6 max-w-5xl mx-auto">
          <MainHeadline />
        </div>

        {/* Left floating product card */}
        <div className="absolute top-[110px] lg:top-[135px] left-6 lg:left-12 z-20">
          <ProductCard onSelectCategory={(cat) => onSelectCategory(cat)} floating />
        </div>

        {/* Right floating product/video card */}
        <div className="absolute top-[110px] lg:top-[135px] right-6 lg:right-12 z-20">
          <VideoCard onOpenVideo={onOpenVideo} floating />
        </div>

        {/* Bottom three-panel product gallery */}
        <ProductGallery onExplore={() => onSelectCategory('todos')} />
      </div>

      {/* ===================================================
          MOBILE STACKED COMPOSITION (< md)
         =================================================== */}
      <div className="flex md:hidden relative z-10 flex-col px-5 pt-6 pb-12">
        <MainHeadline compact />

        <p
          className="mt-4 text-center text-sm text-[#53685A] max-w-sm mx-auto leading-relaxed animate-fade-up"
          style={{ animationDelay: '0.55s' }}
        >
          Descubre nuestra variedad de envases y empaques diseñados para impulsar cada marca e industria.
        </p>

        <div className="mt-6 flex justify-center animate-scale-in" style={{ animationDelay: '0.65s' }}>
          <a
            href="#productos"
            onClick={() => onSelectCategory('todos')}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#203C33] text-[#F2EFE7] font-semibold text-xs tracking-[0.14em] uppercase px-7 py-3.5 shadow-md"
          >
            <span>EXPLORAR PRODUCTOS</span>
            <ArrowRight className="w-4 h-4 text-[#CDA45D]" aria-hidden="true" />
          </a>
        </div>

        {/* Two side-by-side product cards */}
        <div className="mt-9 grid grid-cols-2 gap-4 items-start">
          <ProductCard onSelectCategory={(cat) => onSelectCategory(cat)} floating={false} />
          <VideoCard onOpenVideo={onOpenVideo} floating={false} />
        </div>

        {/* Compact 3-column gallery */}
        <ProductGallery compact />
      </div>
    </section>
  );
}
