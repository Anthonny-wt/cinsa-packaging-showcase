import { ProductOverlay } from './ProductOverlay';

interface ProductGalleryProps {
  onExplore?: () => void;
  compact?: boolean;
}

export function ProductGallery({ onExplore, compact = false }: ProductGalleryProps) {
  if (compact) {
    return (
      <div className="grid grid-cols-3 gap-2.5 w-full mt-8">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#E8E4D9]">
          <img
            src="/images/gallery-pet-bottles.jpg"
            alt="Botellas PET transparentes de diferentes capacidades"
            width={1000}
            height={1333}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#203C33]/85 to-transparent">
            <span className="text-[10px] font-medium text-[#F2EFE7] leading-tight block">
              Botellas PET
            </span>
          </div>
        </div>

        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#E8E4D9] -translate-y-2 shadow-md">
          <img
            src="/images/gallery-hero-collection.jpg"
            alt="Colección premium de envases y empaques CINSA"
            width={1200}
            height={1500}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#203C33]/85 to-transparent">
            <span className="text-[10px] font-medium text-[#CDA45D] leading-tight block">
              Colección
            </span>
          </div>
        </div>

        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#E8E4D9]">
          <img
            src="/images/gallery-jars-lids.jpg"
            alt="Frascos, envases y tapas de precisión"
            width={1000}
            height={1333}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#203C33]/85 to-transparent">
            <span className="text-[10px] font-medium text-[#F2EFE7] leading-tight block">
              Frascos y Tapas
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-10 flex items-end gap-0 pointer-events-auto"
      aria-label="Galería de envases y empaques CINSA"
    >
      {/* Left panel */}
      <div
        className="relative flex-1 overflow-hidden bg-[#E8E4D9] group animate-photo-reveal"
        style={{
          height: 'min(52vh, 42vw)',
          maxHeight: 'min(68vh, 55vw)',
          animationDelay: '1.0s',
        }}
      >
        <img
          src="/images/gallery-pet-bottles.jpg"
          alt="Botellas PET transparentes CINSA"
          width={1000}
          height={1333}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <ProductOverlay variant="left" />
      </div>

      {/* Center panel — LCP candidate */}
      <div
        className="relative flex-[1.3] overflow-hidden bg-[#E8E4D9] group shadow-2xl shadow-[#203C33]/20 z-20 animate-photo-reveal"
        style={{
          height: 'min(64vh, 52vw)',
          maxHeight: 'min(85vh, 70vw)',
          animationDelay: '0.88s',
        }}
      >
        <img
          src="/images/gallery-hero-collection.jpg"
          alt="Composición premium de envases, botellas PET y frascos CINSA"
          width={1200}
          height={1500}
          fetchPriority="high"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <ProductOverlay variant="center" onExplore={onExplore} />
      </div>

      {/* Right panel */}
      <div
        className="relative flex-1 overflow-hidden bg-[#E8E4D9] group animate-photo-reveal"
        style={{
          height: 'min(52vh, 42vw)',
          maxHeight: 'min(68vh, 55vw)',
          animationDelay: '1.06s',
        }}
      >
        <img
          src="/images/gallery-jars-lids.jpg"
          alt="Frascos alimenticios, contenedores y tapas CINSA"
          width={1000}
          height={1333}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <ProductOverlay variant="right" />
      </div>
    </div>
  );
}
