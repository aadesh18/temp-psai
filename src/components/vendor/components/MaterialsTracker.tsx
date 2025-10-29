import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  Plus, 
  Minus, 
  Trash2, 
  DollarSign,
  Scan,
  Edit3,
  Check,
  X
} from 'lucide-react';
import { MaterialItem } from '@/hooks/useJobChecklist';
import { toast } from 'sonner';

interface MaterialsTrackerProps {
  materials: MaterialItem[];
  onAddMaterial: (material: Omit<MaterialItem, 'id'>) => void;
  onUpdateMaterial: (id: string, updates: Partial<MaterialItem>) => void;
  onRemoveMaterial: (id: string) => void;
}

const MaterialsTracker: React.FC<MaterialsTrackerProps> = ({
  materials,
  onAddMaterial,
  onUpdateMaterial,
  onRemoveMaterial
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newMaterial, setNewMaterial] = useState({
    name: '',
    quantity: 1,
    unit: 'pcs',
    cost: 0
  });

  const totalCost = materials.reduce((sum, item) => sum + (item.cost || 0) * item.quantity, 0);

  const handleAddMaterial = () => {
    if (!newMaterial.name.trim()) return;
    
    onAddMaterial({
      name: newMaterial.name,
      quantity: newMaterial.quantity,
      unit: newMaterial.unit,
      cost: newMaterial.cost
    });
    
    setNewMaterial({ name: '', quantity: 1, unit: 'pcs', cost: 0 });
    setIsAdding(false);
    toast.success('Material added successfully!');
  };

  const handleQuantityChange = (id: string, change: number) => {
    const material = materials.find(m => m.id === id);
    if (!material) return;
    
    const newQuantity = Math.max(0, material.quantity + change);
    onUpdateMaterial(id, { quantity: newQuantity });
  };

  const handleScanBarcode = () => {
    // Simulate barcode scanning
    toast.success('Barcode scanning feature coming soon!');
  };

  const commonUnits = ['pcs', 'ft', 'in', 'lbs', 'gal', 'oz', 'sq ft', 'lin ft'];

  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-white text-lg flex items-center gap-2">
            <Package className="h-5 w-5" />
            Materials Used
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-white/10 text-white border-white/20">
              {materials.length} items
            </Badge>
            {totalCost > 0 && (
              <Badge variant="outline" className="bg-green-500/20 text-green-200 border-green-500/30">
                ${totalCost.toFixed(2)}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Materials List */}
        <div className="space-y-3 mb-4">
          {materials.map((material) => (
            <div key={material.id} className="bg-white/5 rounded-lg p-3">
              {editingId === material.id ? (
                <div className="space-y-2">
                  <Input
                    value={material.name}
                    onChange={(e) => onUpdateMaterial(material.id, { name: e.target.value })}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Material name"
                  />
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={material.quantity}
                      onChange={(e) => onUpdateMaterial(material.id, { quantity: Number(e.target.value) })}
                      className="bg-white/10 border-white/20 text-white flex-1"
                      min="0"
                    />
                    <select
                      value={material.unit}
                      onChange={(e) => onUpdateMaterial(material.id, { unit: e.target.value })}
                      className="bg-white/10 border border-white/20 text-white rounded-md px-3 py-2"
                    >
                      {commonUnits.map(unit => (
                        <option key={unit} value={unit} className="bg-gray-800">
                          {unit}
                        </option>
                      ))}
                    </select>
                    <Input
                      type="number"
                      value={material.cost || 0}
                      onChange={(e) => onUpdateMaterial(material.id, { cost: Number(e.target.value) })}
                      className="bg-white/10 border-white/20 text-white flex-1"
                      placeholder="Cost"
                      step="0.01"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setEditingId(null)}
                      size="sm"
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button
                      onClick={() => setEditingId(null)}
                      size="sm"
                      variant="outline"
                      className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white font-medium">{material.name}</span>
                      {material.barcode && (
                        <Badge variant="outline" className="bg-blue-500/20 text-blue-200 border-blue-500/30 text-xs">
                          Scanned
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-white/70">
                      <span>{material.quantity} {material.unit}</span>
                      {material.cost && (
                        <span className="text-green-400">
                          ${(material.cost * material.quantity).toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Button
                      onClick={() => handleQuantityChange(material.id, -1)}
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-white hover:bg-white/10"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    
                    <span className="mx-2 text-white font-mono">
                      {material.quantity}
                    </span>
                    
                    <Button
                      onClick={() => handleQuantityChange(material.id, 1)}
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-white hover:bg-white/10"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      onClick={() => setEditingId(material.id)}
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-white hover:bg-white/10 ml-2"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    
                    <Button
                      onClick={() => onRemoveMaterial(material.id)}
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 text-red-400 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add Material Form */}
        {isAdding && (
          <div className="bg-white/5 rounded-lg p-3 mb-4 space-y-3">
            <Input
              value={newMaterial.name}
              onChange={(e) => setNewMaterial(prev => ({ ...prev, name: e.target.value }))}
              className="bg-white/10 border-white/20 text-white"
              placeholder="Material name (e.g., PVC Pipe, Copper Fitting)"
            />
            
            <div className="flex gap-2">
              <Input
                type="number"
                value={newMaterial.quantity}
                onChange={(e) => setNewMaterial(prev => ({ ...prev, quantity: Number(e.target.value) }))}
                className="bg-white/10 border-white/20 text-white flex-1"
                placeholder="Qty"
                min="1"
              />
              
              <select
                value={newMaterial.unit}
                onChange={(e) => setNewMaterial(prev => ({ ...prev, unit: e.target.value }))}
                className="bg-white/10 border border-white/20 text-white rounded-md px-3 py-2"
              >
                {commonUnits.map(unit => (
                  <option key={unit} value={unit} className="bg-gray-800">
                    {unit}
                  </option>
                ))}
              </select>
              
              <Input
                type="number"
                value={newMaterial.cost}
                onChange={(e) => setNewMaterial(prev => ({ ...prev, cost: Number(e.target.value) }))}
                className="bg-white/10 border-white/20 text-white flex-1"
                placeholder="Cost per unit"
                step="0.01"
              />
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={handleAddMaterial}
                size="sm"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                <Check className="h-4 w-4 mr-2" />
                Add Material
              </Button>
              <Button
                onClick={() => setIsAdding(false)}
                size="sm"
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-2">
          <Button
            onClick={() => setIsAdding(true)}
            size="sm"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            disabled={isAdding}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Material
          </Button>
          
          <Button
            onClick={handleScanBarcode}
            size="sm"
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Scan className="h-4 w-4 mr-2" />
            Scan
          </Button>
        </div>

        {/* Total Cost Summary */}
        {totalCost > 0 && (
          <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-green-200 font-medium">Total Materials Cost</span>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-green-400" />
                <span className="text-green-400 font-bold text-lg">
                  ${totalCost.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MaterialsTracker;