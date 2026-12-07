import { Play } from 'lucide-react';

interface VideoCardProps {
  onOpenVideo: () => void;
  floating?: boolean;
}

export function VideoCard({ onOpenVideo, floating = true }: VideoCardProps) {
  return (
    <article
      className={
        floating
          ? 'group animate-slide-in-right transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]'
          : 'group transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]'
      }
      style={
        floating
          ? {
              width: 'clamp(145px, 12vw, 190px)',
              animationDelay: '0.78s',
            }
          : undefined
      }
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[#E8E4D9] shadow-md shadow-[#203C33]/10 ring-1 ring-[#203C33]/8">
        <img
          src="/images/packaging-jars-card.jpg"
          alt="Colección de frascos y envases CINSA"
          width={800}
          height={1067}
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />

        <button
          type="button"
          onClick={onOpenVideo}
          aria-label="Reproducir presentación de soluciones de envasado CINSA"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#203C33]/90 text-[#F2EFE7] backdrop-blur-sm border border-[#F2EFE7]/30 shadow-lg transition-all duration-300 hover:bg-[#CDA45D] hover:text-[#203C33] hover:scale-[1.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-3 text-[11px] lg:text-xs font-medium text-[#292D28] leading-snug text-center">
        Conoce nuestras soluciones de envasado
      </p>
    </article>
  );
}
