
import React from 'react';

const MapLegend: React.FC = () => {
  const legendItems = [
    { color: 'bg-green-500', label: 'Available' },
    { color: 'bg-blue-500', label: 'On Job' },
    { color: 'bg-yellow-500', label: 'En Route' },
    { color: 'bg-purple-500', label: 'On Break' },
    { color: 'bg-gray-500', label: 'Offline' }
  ];

  return (
    <div className="mt-4 flex flex-wrap gap-4 text-xs">
      {legendItems.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
          <span className="text-gray-300">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default MapLegend;
