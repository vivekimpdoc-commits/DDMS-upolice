import { createContext, useState, useContext, type ReactNode } from 'react';

type HierarchyLevel = {
  level: 'DGP HQ' | 'zone' | 'range' | 'district' | 'thana';
  value: string;
};

interface HierarchyContextType {
  hierarchy: HierarchyLevel;
  setHierarchy: (hierarchy: HierarchyLevel) => void;
}

const HierarchyContext = createContext<HierarchyContextType | undefined>(undefined);

export const HierarchyProvider = ({ children }: { children: ReactNode }) => {
  const [hierarchy, setHierarchy] = useState<HierarchyLevel>({ level: 'DGP HQ', value: 'UP' });

  return (
    <HierarchyContext.Provider value={{ hierarchy, setHierarchy }}>
      {children}
    </HierarchyContext.Provider>
  );
};

export const useHierarchy = () => {
  const context = useContext(HierarchyContext);
  if (context === undefined) {
    throw new Error('useHierarchy must be used within a HierarchyProvider');
  }
  return context;
};
