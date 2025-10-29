
export const getStatusColor = (status: string): string => {
  const colors = {
    available: '#10b981',
    on_job: '#3b82f6',
    en_route: '#f59e0b',
    break: '#8b5cf6',
    offline: '#6b7280'
  };
  return colors[status as keyof typeof colors] || '#6b7280';
};

export const getStatusIcon = (status: string): string => {
  const icons = {
    available: '<circle cx="12" cy="12" r="8"/>',
    on_job: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    en_route: '<polygon points="3,11 22,2 13,21 11,13 3,11"/>',
    break: '<circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>',
    offline: '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>'
  };
  return icons[status as keyof typeof icons] || icons.offline;
};

export const createMarkerElement = (member: any): HTMLDivElement => {
  const markerElement = document.createElement('div');
  markerElement.className = 'team-marker';
  markerElement.style.cssText = `
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 3px solid white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    background-color: ${getStatusColor(member.status)};
  `;

  const icon = getStatusIcon(member.status);
  markerElement.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="white">${icon}</svg>`;

  return markerElement;
};

export const createPopupHTML = (member: any): string => {
  return `
    <div class="p-2">
      <h3 class="font-semibold text-sm">${member.name}</h3>
      <p class="text-xs text-gray-600">${member.employee_id}</p>
      <p class="text-xs capitalize">${member.status.replace('_', ' ')}</p>
    </div>
  `;
};
