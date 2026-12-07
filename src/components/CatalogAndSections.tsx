import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles, Mail, Phone, MapPin } from 'lucide-react';
import { CATALOG_CATEGORIES, INDUSTRY_SOLUTIONS, PACKAGING_PRODUCTS } from '../data/catalog';
import { CinsaLogo } from './CinsaLogo';

interface CatalogAndSectionsProps {
  activeCategory: 'todos' | 'botellas-pet' | 'frascos-alimentos' | 'envases-industriales' | 'tapas-cierres';
  onCategoryChange: (category: 'todos' | 'botellas-pet' | 'frascos-alimentos' | 'envases-industriales' | 'tapas-cierres') => void;
}

export function CatalogAndSections({ activeCategory, onCategoryChange }: CatalogAndSectionsProps) {
  const [submitted, setSubmitted] = useState(false);

  const visibleProducts =
    activeCategory === 'todos'
      ? PACKAGING_PRODUCTS
      : PACKAGING_PRODUCTS.filter((p) => p.category === activeCategory);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* ===================================================
          PRODUCTOS — DIGITAL SHOWROOM CATALOG
         =================================================== */}
      <section id="productos" className="bg-[#F2EFE7] py-20 lg:py-28 px-5 md:px-10 lg:px-12 border-t border-[#203C33]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#CDA45D]">
                Catálogo Digital
              </p>
              <h2 className="mt-2 font-editorial text-4xl md:text-5xl font-medium text-[#203C33] tracking-[-0.02em]">
                Líneas de Envases y Empaques
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por categoría de envase">
              {CATALOG_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#203C33] text-[#F2EFE7] shadow-sm'
                        : 'bg-[#E8E4D9] text-[#203C33] hover:bg-[#203C33]/12'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="group rounded-2xl bg-[#E8E4D9]/65 border border-[#203C33]/10 overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E4D9]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CDA45D]">
                      {product.categoryLabel}
                    </span>
                    <span className="text-[11px] font-medium text-[#53685A]">{product.material}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#203C33]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#53685A] leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#203C33]/10 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#292D28]">{product.capacity}</span>
                    <a
                      href="#contacto"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#203C33] hover:text-[#CDA45D] transition-colors"
                    >
                      <span>Cotizar</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================
          SOLUCIONES POR INDUSTRIA
         =================================================== */}
      <section id="soluciones" className="bg-[#E8E4D9] py-20 lg:py-28 px-5 md:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#53685A]">
              Aplicaciones Comerciales
            </p>
            <h2 className="mt-2 font-editorial text-4xl md:text-5xl font-medium text-[#203C33] tracking-[-0.02em]">
              Soluciones diseñadas para cada sector
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {INDUSTRY_SOLUTIONS.map((sol, index) => (
              <div
                key={sol.title}
                className="rounded-2xl bg-[#F2EFE7] p-8 border border-[#203C33]/10 flex flex-col justify-between"
              >
                <div>
                  <span className="font-editorial text-3xl text-[#CDA45D]">0{index + 1}</span>
                  <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#203C33]">
                    {sol.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#53685A] leading-relaxed">
                    {sol.description}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-[#203C33]/10 text-xs font-semibold tracking-[0.08em] uppercase text-[#203C33]">
                  {sol.formats}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================
          NOSOTROS — IDENTIDAD CORPORATIVA CINSA
         =================================================== */}
      <section id="nosotros" className="bg-[#203C33] text-[#F2EFE7] py-20 lg:py-28 px-5 md:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#CDA45D]">
              Sobre CINSA
            </p>
            <h2 className="mt-3 font-editorial text-4xl md:text-5xl font-medium leading-[1.05] text-white">
              Precisión industrial con sensibilidad estética
            </h2>
            <p className="mt-5 text-sm md:text-base text-[#E8E4D9]/85 leading-relaxed">
              En CINSA — Envases y Empaques desarrollamos soluciones de envasado que protegen el contenido y elevan la presencia comercial de cada producto. Combinamos ingeniería en materiales, consistencia en suministro y asesoría personalizada.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <ShieldCheck className="w-5 h-5 text-[#CDA45D]" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-white">Calidad Certificada</p>
                <p className="mt-1 text-xs text-[#E8E4D9]/75">Materiales confiables para uso alimenticio e industrial.</p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <Layers className="w-5 h-5 text-[#CDA45D]" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-white">Amplio Portafolio</p>
                <p className="mt-1 text-xs text-[#E8E4D9]/75">Botellas PET, frascos, contenedores y tapas a medida.</p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4">
                <Sparkles className="w-5 h-5 text-[#CDA45D]" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-white">Diseño Funcional</p>
                <p className="mt-1 text-xs text-[#E8E4D9]/75">Proporciones limpias pensadas para destacar en anaquel.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-[#162a24]">
              <img
                src="/images/gallery-hero-collection.jpg"
                alt="Showroom corporativo de soluciones de envasado CINSA"
                loading="lazy"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          CONTACTO COMERCIAL
         =================================================== */}
      <section id="contacto" className="bg-[#F2EFE7] py-20 lg:py-28 px-5 md:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#CDA45D]">
              Contacto Comercial
            </p>
            <h2 className="mt-2 font-editorial text-4xl md:text-5xl font-medium text-[#203C33]">
              Hablemos de tu próximo envase
            </h2>
            <p className="mt-4 text-sm text-[#53685A] leading-relaxed">
              Nuestro equipo asesor te acompaña a elegir el formato, capacidad y cierre ideal para tu línea de producción.
            </p>

            <div className="mt-8 space-y-4 text-sm text-[#292D28]">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E4D9] text-[#203C33]">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>contacto@cinsaenvases.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E4D9] text-[#203C33]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Atención comercial personalizada</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E4D9] text-[#203C33]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Distribución nacional para múltiples industrias</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#E8E4D9]/75 border border-[#203C33]/10 p-6 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-11 h-11 text-[#203C33] mx-auto" aria-hidden="true" />
                  <h3 className="mt-4 font-editorial text-3xl font-medium text-[#203C33]">
                    Solicitud recibida
                  </h3>
                  <p className="mt-2 text-sm text-[#53685A] max-w-md mx-auto">
                    Gracias por contactar a CINSA — Envases y Empaques. Un asesor comercial se pondrá en contacto contigo a la brevedad.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-[#203C33]/35 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#203C33] hover:bg-[#203C33] hover:text-[#F2EFE7] transition-colors cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="cinsa-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#203C33]">
                      Nombre completo
                    </label>
                    <input
                      id="cinsa-name"
                      type="text"
                      required
                      placeholder="Tu nombre"
                      className="mt-2 w-full rounded-xl bg-white border border-[#203C33]/18 px-4 py-3 text-sm text-[#292D28] focus:outline-none focus:border-[#203C33]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cinsa-company" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#203C33]">
                      Empresa
                    </label>
                    <input
                      id="cinsa-company"
                      type="text"
                      required
                      placeholder="Nombre de tu empresa"
                      className="mt-2 w-full rounded-xl bg-white border border-[#203C33]/18 px-4 py-3 text-sm text-[#292D28] focus:outline-none focus:border-[#203C33]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cinsa-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#203C33]">
                      Correo corporativo
                    </label>
                    <input
                      id="cinsa-email"
                      type="email"
                      required
                      placeholder="nombre@empresa.com"
                      className="mt-2 w-full rounded-xl bg-white border border-[#203C33]/18 px-4 py-3 text-sm text-[#292D28] focus:outline-none focus:border-[#203C33]"
                    />
                  </div>
                  <div>
                    <label htmlFor="cinsa-line" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#203C33]">
                      Línea de interés
                    </label>
                    <select
                      id="cinsa-line"
                      className="mt-2 w-full rounded-xl bg-white border border-[#203C33]/18 px-4 py-3 text-sm text-[#292D28] focus:outline-none focus:border-[#203C33]"
                    >
                      <option>Botellas PET</option>
                      <option>Frascos y Alimentos</option>
                      <option>Envases Industriales</option>
                      <option>Tapas y Cierres</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cinsa-msg" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#203C33]">
                      Detalles del proyecto
                    </label>
                    <textarea
                      id="cinsa-msg"
                      rows={3}
                      required
                      placeholder="Cuéntanos capacidades, volúmenes estimados o requerimientos de tu envase..."
                      className="mt-2 w-full rounded-xl bg-white border border-[#203C33]/18 px-4 py-3 text-sm text-[#292D28] focus:outline-none focus:border-[#203C33]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#203C33] hover:bg-[#2a4d42] text-[#F2EFE7] font-semibold text-xs tracking-[0.14em] uppercase px-8 py-3.5 transition-all duration-300 hover:scale-[1.03] cursor-pointer"
                    >
                      <span>Solicitar cotización</span>
                      <ArrowRight className="w-4 h-4 text-[#CDA45D]" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#E8E4D9] border-t border-[#203C33]/10 py-10 px-5 md:px-10 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <CinsaLogo className="w-[140px] h-[38px]" />
          <p className="text-xs text-[#53685A]">
            © {new Date().getFullYear()} CINSA — Envases y Empaques. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
