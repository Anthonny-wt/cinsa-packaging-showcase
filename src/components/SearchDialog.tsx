import { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { PACKAGING_PRODUCTS, type PackagingProduct } from '../data/catalog';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: PackagingProduct) => void;
}

export function SearchDialog({ open, onClose, onSelectProduct }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Progressive fallback for light-dismiss where closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const filtered = PACKAGING_PRODUCTS.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="search-dialog-title"
      onClose={onClose}
      className="m-auto w-[92vw] max-w-2xl rounded-2xl bg-[#F2EFE7] p-0 text-[#292D28] shadow-2xl border border-[#203C33]/15"
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#203C33]/12">
          <h1 id="search-dialog-title" className="font-editorial text-2xl font-semibold text-[#203C33]">
            Buscar en el catálogo CINSA
          </h1>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Cerrar buscador"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#203C33]/25 text-[#203C33] hover:bg-[#203C33] hover:text-[#F2EFE7] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="relative mt-5">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#53685A]"
            aria-hidden="true"
          />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar botellas PET, frascos, HDPE, tapas..."
            aria-label="Buscar envases y empaques"
            className="w-full rounded-full bg-white border border-[#203C33]/20 pl-11 pr-5 py-3 text-sm text-[#292D28] placeholder:text-[#53685A]/70 focus:outline-none focus:border-[#203C33]"
          />
        </div>

        <div className="mt-5 max-h-[50vh] overflow-y-auto divide-y divide-[#203C33]/10">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#53685A]">
              No encontramos envases que coincidan con "{query}".
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectProduct(item);
                  dialogRef.current?.close();
                }}
                className="w-full flex items-center gap-4 py-3.5 px-2 text-left hover:bg-[#E8E4D9]/70 rounded-xl transition-colors cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  width={56}
                  height={56}
                  fetchPriority="low"
                  className="h-14 w-14 rounded-lg object-cover bg-[#E8E4D9] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CDA45D]">
                    {item.categoryLabel}
                  </p>
                  <p className="font-editorial text-lg font-semibold text-[#203C33] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#53685A] truncate">{item.capacity} · {item.material}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#203C33] shrink-0" aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
