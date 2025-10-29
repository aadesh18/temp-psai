import React from 'react';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package, AlertTriangle, Plus, Search } from 'lucide-react';

interface MaintenanceInventoryTabProps {
  user: User | null;
}

const MaintenanceInventoryTab: React.FC<MaintenanceInventoryTabProps> = ({ user }) => {
  // Mock data - will be replaced with real data hooks
  const inventoryItems = [
    {
      id: '1',
      name: 'HVAC Filters (16x20)',
      code: 'HVF-1620',
      category: 'HVAC',
      currentStock: 5,
      minStock: 10,
      unitCost: 12.50,
      location: 'Storage Room A'
    },
    {
      id: '2',
      name: 'LED Light Bulbs (60W)',
      code: 'LED-60W',
      category: 'Electrical',
      currentStock: 25,
      minStock: 15,
      unitCost: 8.99,
      location: 'Storage Room B'
    },
    {
      id: '3',
      name: 'Toilet Flappers',
      code: 'PLB-FLAP',
      category: 'Plumbing',
      currentStock: 2,
      minStock: 8,
      unitCost: 15.75,
      location: 'Storage Room A'
    },
    {
      id: '4',
      name: 'Door Handles (Brass)',
      code: 'HDW-DBR',
      category: 'Hardware',
      currentStock: 12,
      minStock: 6,
      unitCost: 45.00,
      location: 'Hardware Cabinet'
    }
  ];

  const getStockStatus = (current: number, minimum: number) => {
    if (current <= minimum * 0.3) {
      return <Badge className="bg-red-600 text-white">Critical</Badge>;
    } else if (current <= minimum) {
      return <Badge className="bg-orange-600 text-white">Low</Badge>;
    } else {
      return <Badge className="bg-green-600 text-white">Good</Badge>;
    }
  };

  const lowStockItems = inventoryItems.filter(item => item.currentStock <= item.minStock);
  
  const canManageInventory = user?.role && ['maintenance_coordinator', 'maintenance_director'].includes(user.role);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white">Inventory</h2>
          <p className="text-white/80 text-sm">
            Track supplies and materials
          </p>
        </div>
        {canManageInventory && (
          <Button 
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            size="sm"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
        <input
          type="text"
          placeholder="Search inventory..."
          className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
        />
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Card className="bg-red-900/30 backdrop-blur-md border-red-500/50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <h3 className="font-semibold text-white">Low Stock Alert</h3>
            </div>
            <p className="text-white/80 text-sm mb-3">
              {lowStockItems.length} items need restocking
            </p>
            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-white">{item.name}</span>
                  <span className="text-red-300">{item.currentStock} left</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Filters */}
      <div className="flex space-x-2 overflow-x-auto">
        {['All', 'HVAC', 'Electrical', 'Plumbing', 'Hardware'].map((category) => (
          <button
            key={category}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm whitespace-nowrap transition-colors"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Inventory Items */}
      <div className="space-y-3">
        {inventoryItems.map((item) => (
          <Card key={item.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-white">{item.name}</h3>
                    <Badge className="bg-blue-600 text-white text-xs">{item.category}</Badge>
                  </div>
                  <p className="text-sm text-white/70 mb-1">Code: {item.code}</p>
                  <p className="text-sm text-white/70">Location: {item.location}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  {getStockStatus(item.currentStock, item.minStock)}
                  <span className="text-white font-medium">${item.unitCost.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <div className="flex items-center space-x-4 text-sm text-white/80">
                  <div>
                    <span className="font-medium text-white">{item.currentStock}</span> in stock
                  </div>
                  <div>
                    Min: <span className="text-orange-300">{item.minStock}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Request
                  </Button>
                  {canManageInventory && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      Restock
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions for Managers */}
      {canManageInventory && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Package className="h-5 w-5 mr-2" />
              Inventory Management
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Bulk Reorder
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              Add Supplier
            </Button>
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              Stock Report
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Usage Analytics
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MaintenanceInventoryTab;