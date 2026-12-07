import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MobileNavigation } from './components/MobileNavigation';
import { SearchDialog } from './components/SearchDialog';
import { VideoDialog } from './components/VideoDialog';
import { CatalogAndSections } from './components/CatalogAndSections';
import type { PackagingProduct } from './data/catalog';

type CategoryFilter =
  | 'todos'
  | 'botellas-pet'
  | 'frascos-alimentos'
  | 'envases-industriales'
  | 'tapas-cierres';

export function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('todos');

  const handleSelectProduct = (product: PackagingProduct) => {
    setActiveCategory(product.category);
    const section = document.getElementById('productos');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F2EFE7] text-[#292D28]">
      <main>
        <HeroSection
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenVideo={() => setVideoOpen(true)}
          onSelectCategory={setActiveCategory}
        />

        <CatalogAndSections
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </main>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      <VideoDialog
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
      />
    </div>
  );
}

export default App;
