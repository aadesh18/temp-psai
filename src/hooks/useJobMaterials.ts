import { useState, useCallback } from 'react';

export interface MaterialItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  cost?: number;
  barcode?: string;
}

export const useJobMaterials = () => {
  const [materials, setMaterials] = useState<MaterialItem[]>([]);

  const addMaterial = useCallback((material: Omit<MaterialItem, 'id'>) => {
    const newMaterial: MaterialItem = {
      ...material,
      id: `material-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    setMaterials(prev => [...prev, newMaterial]);
  }, []);

  const removeMaterial = useCallback((materialId: string) => {
    setMaterials(prev => prev.filter(m => m.id !== materialId));
  }, []);

  const updateMaterial = useCallback((materialId: string, updates: Partial<MaterialItem>) => {
    setMaterials(prev => prev.map(m => 
      m.id === materialId ? { ...m, ...updates } : m
    ));
  }, []);

  return {
    materials,
    addMaterial,
    removeMaterial,
    updateMaterial
  };
};