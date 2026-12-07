import { useEffect, useRef } from 'react';
import { X, PlayCircle, ArrowRight } from 'lucide-react';

interface VideoDialogProps {
  open: boolean;
  onClose: () => void;
  videoUrl?: string;
}

export function VideoDialog({ open, onClose, videoUrl }: VideoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="video-dialog-title"
      onClose={onClose}
      className="m-auto w-[92vw] max-w-3xl rounded-2xl bg-[#203C33] p-0 text-[#F2EFE7] shadow-2xl border border-[#CDA45D]/25"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#CDA45D] font-semibold">
              CINSA · Presentación Corporativa
            </p>
            <h1 id="video-dialog-title" className="font-editorial text-2xl sm:text-3xl font-medium text-white mt-1">
              Conoce nuestras soluciones de envasado
            </h1>
          </div>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Cerrar presentación"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-[#CDA45D] hover:text-[#203C33] hover:border-[#CDA45D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="mt-6 relative aspect-video w-full overflow-hidden rounded-xl bg-[#162a24]">
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="relative h-full w-full flex flex-col items-center justify-center p-6 text-center">
              <img
                src="/images/gallery-hero-collection.jpg"
                alt="Showroom de envases y empaques CINSA"
                fetchPriority="low"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="relative z-10 max-w-md">
                <PlayCircle className="w-12 h-12 text-[#CDA45D] mx-auto mb-3" strokeWidth={1.5} aria-hidden="true" />
                <p className="font-editorial text-2xl text-white">
                  Manufactura de precisión para cada industria
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#E8E4D9]/85 leading-relaxed">
                  Explora nuestras líneas de botellas PET, frascos alimenticios, envases industriales y tapas diseñadas bajo los más altos estándares de calidad.
                </p>
                <a
                  href="#productos"
                  onClick={() => dialogRef.current?.close()}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#CDA45D] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#203C33] hover:scale-[1.04] transition-transform"
                >
                  <span>Ver catálogo completo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
