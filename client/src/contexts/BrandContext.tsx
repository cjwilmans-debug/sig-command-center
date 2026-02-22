import { createContext, useContext, useState, ReactNode } from 'react';
import { brands, Brand } from '@/lib/mockData';

interface BrandContextType {
  selectedBrandId: string | null; // null = "All Brands"
  selectedBrand: Brand | null;
  setSelectedBrandId: (id: string | null) => void;
  allBrands: Brand[];
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export function BrandProvider({ children }: { children: ReactNode }) {
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const selectedBrand = selectedBrandId ? brands.find(b => b.id === selectedBrandId) || null : null;

  return (
    <BrandContext.Provider value={{ selectedBrandId, selectedBrand, setSelectedBrandId, allBrands: brands }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error('useBrand must be used within BrandProvider');
  return ctx;
}
