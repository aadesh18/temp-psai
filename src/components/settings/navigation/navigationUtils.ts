import { NavigationItem } from './navigationConfig';

export const filterNavigationItems = (
  items: NavigationItem[],
  userRole: string | undefined,
  searchQuery: string
): NavigationItem[] => {
  return items.filter(item => {
    // Role-based filtering
    if (item.roles && !item.roles.includes(userRole || '')) {
      return false;
    }
    
    // Search filtering
    if (searchQuery) {
      return item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
             item.description.toLowerCase().includes(searchQuery.toLowerCase());
    }
    
    return true;
  });
};