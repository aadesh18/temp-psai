
import { Vendor } from '@/types/vendor';

export const getVendorStatusColor = (status: string) => {
  const colors = {
    available: '#10b981', // green-500
    working: '#3b82f6',   // blue-500
    en_route: '#f59e0b',  // yellow-500
    offline: '#6b7280'    // gray-500
  };
  return colors[status as keyof typeof colors] || colors.offline;
};

export const getVendorStatusIcon = (status: string) => {
  const icons = {
    available: '✓',
    working: '⚡',
    en_route: '🚗',
    offline: '●'
  };
  return icons[status as keyof typeof icons] || icons.offline;
};

export const createVendorMarkerElement = (vendor: any) => {
  const markerElement = document.createElement('div');
  markerElement.className = 'vendor-marker';
  markerElement.style.cssText = `
    width: 32px;
    height: 32px;
    background-color: ${getVendorStatusColor(vendor.status)};
    border: 3px solid white;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: bold;
    color: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    transition: transform 0.2s ease;
  `;
  
  markerElement.innerHTML = getVendorStatusIcon(vendor.status);
  
  markerElement.addEventListener('mouseenter', () => {
    markerElement.style.transform = 'scale(1.1)';
  });
  
  markerElement.addEventListener('mouseleave', () => {
    markerElement.style.transform = 'scale(1)';
  });
  
  return markerElement;
};

export const createVendorPopupHTML = (vendor: any) => {
  return `
    <div class="vendor-popup" style="min-width: 200px;">
      <div style="font-weight: bold; font-size: 16px; margin-bottom: 8px; color: #1f2937;">
        ${vendor.name}
      </div>
      <div style="margin-bottom: 4px; color: #4b5563;">
        <strong>Category:</strong> ${vendor.category}
      </div>
      <div style="margin-bottom: 4px; color: #4b5563;">
        <strong>Status:</strong> 
        <span style="color: ${getVendorStatusColor(vendor.status)}; font-weight: bold;">
          ${vendor.status.replace('_', ' ').toUpperCase()}
        </span>
      </div>
      <div style="margin-bottom: 4px; color: #4b5563;">
        <strong>Distance:</strong> ${vendor.distance}
      </div>
      <div style="margin-bottom: 4px; color: #4b5563;">
        <strong>Active Jobs:</strong> ${vendor.currentJobs}
      </div>
      <div style="margin-bottom: 8px; color: #4b5563;">
        <strong>InSITE22 Score:</strong> 
        <span style="color: #10b981; font-weight: bold;">${vendor.inSITE22Score}</span>
      </div>
      ${vendor.eta ? `
        <div style="background: #dbeafe; padding: 4px 8px; border-radius: 4px; font-size: 12px; color: #1e40af;">
          <strong>ETA:</strong> ${vendor.eta}
        </div>
      ` : ''}
    </div>
  `;
};
