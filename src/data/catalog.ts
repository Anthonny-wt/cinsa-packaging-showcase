export interface PackagingProduct {
  id: string;
  name: string;
  category: 'botellas-pet' | 'frascos-alimentos' | 'envases-industriales' | 'tapas-cierres';
  categoryLabel: string;
  capacity: string;
  material: string;
  description: string;
  image: string;
}

export const CATALOG_CATEGORIES = [
  { id: 'todos', label: 'Todos los envases' },
  { id: 'botellas-pet', label: 'Botellas PET' },
  { id: 'frascos-alimentos', label: 'Frascos y Alimentos' },
  { id: 'envases-industriales', label: 'Envases Industriales' },
  { id: 'tapas-cierres', label: 'Tapas y Cierres' },
] as const;

export const PACKAGING_PRODUCTS: PackagingProduct[] = [
  {
    id: 'pet-cilindrica-500',
    name: 'Botella PET Cilíndrica Cristal',
    category: 'botellas-pet',
    categoryLabel: 'Botellas PET',
    capacity: '250 ml · 500 ml · 1 L',
    material: 'PET Grado Alimenticio',
    description: 'Claridad óptica superior y pared uniforme ideal para bebidas, aceites y cuidado personal.',
    image: '/images/pet-bottle-card.jpg',
  },
  {
    id: 'frasco-boca-ancha',
    name: 'Frasco Boca Ancha Hermético',
    category: 'frascos-alimentos',
    categoryLabel: 'Frascos y Alimentos',
    capacity: '200 ml · 450 ml · 750 ml',
    material: 'PET / PP Certificado',
    description: 'Diseñado para conservas, especias, alimentos gourmet y productos cosméticos de alta rotación.',
    image: '/images/packaging-jars-card.jpg',
  },
  {
    id: 'linea-envases-hdpe',
    name: 'Envase Industrial Alta Densidad',
    category: 'envases-industriales',
    categoryLabel: 'Envases Industriales',
    capacity: '1 L · 2 L · 4 L',
    material: 'HDPE Alta Resistencia',
    description: 'Resistencia química y estructural superior para formulaciones industriales y limpieza profesional.',
    image: '/images/gallery-hero-collection.jpg',
  },
  {
    id: 'serie-pet-comercial',
    name: 'Serie PET Comercial Multi-Formato',
    category: 'botellas-pet',
    categoryLabel: 'Botellas PET',
    capacity: '120 ml · 350 ml · 500 ml',
    material: 'PET Reciclable 100%',
    description: 'Siluetas estilizadas con rosca estándar que optimizan el etiquetado y la exhibición en anaquel.',
    image: '/images/gallery-pet-bottles.jpg',
  },
  {
    id: 'tapas-precision',
    name: 'Tapas de Rosca y Dosificadores',
    category: 'tapas-cierres',
    categoryLabel: 'Tapas y Cierres',
    capacity: 'Rosca 24/410 · 28/410 · 38 mm',
    material: 'Polipropileno (PP)',
    description: 'Sellado de precisión con acabados mate, metálico y opciones con sello de garantía.',
    image: '/images/gallery-jars-lids.jpg',
  },
  {
    id: 'frasco-cosmetico-atelier',
    name: 'Frasco Atelier Doble Pared',
    category: 'frascos-alimentos',
    categoryLabel: 'Frascos y Alimentos',
    capacity: '50 ml · 100 ml · 250 ml',
    material: 'PETG / Acrílico',
    description: 'Presencia premium y tacto sólido para líneas cosméticas, farmacéuticas y de cuidado especializado.',
    image: '/images/packaging-jars-card.jpg',
  },
];

export const INDUSTRY_SOLUTIONS = [
  {
    title: 'Alimentos y Bebidas',
    description:
      'Envases grado alimenticio con barrera de conservación, claridad cristalina y cierres herméticos que preservan frescura y sabor.',
    formats: 'Botellas PET · Frascos boca ancha · Tapas con sello',
  },
  {
    title: 'Cosmética y Cuidado Personal',
    description:
      'Siluetas minimalistas y acabados sofisticados que elevan la percepción de marca en cada punto de contacto.',
    formats: 'Dosificadores · Frascos atelier · Envases translúcidos',
  },
  {
    title: 'Industria y Hogar',
    description:
      'Contenedores de alta resistencia mecánica y química diseñados para desempeño confiable en líneas de llenado exigentes.',
    formats: 'Envases HDPE · Galones · Tapas de seguridad',
  },
];
