export const isVendorRoute = (path: string): boolean => {
  return path.includes('/vendor-') || path.includes('/maintenance-');
};

export const parseStoredUser = (storedUser: string) => {
  try {
    return JSON.parse(storedUser);
  } catch (error) {
    console.error('Failed to parse stored user:', error);
    return null;
  }
};

export const saveUserToStorage = (user: any): void => {
  try {
    localStorage.setItem('user', JSON.stringify(user));
  } catch (error) {
    console.warn('Failed to save user to localStorage:', error);
  }
};

export const clearUserFromStorage = (): void => {
  try {
    localStorage.removeItem('user');
  } catch (error) {
    console.warn('Failed to clear user from localStorage:', error);
  }
};

export const testLocalStorage = (): boolean => {
  try {
    localStorage.setItem('test', 'test');
    localStorage.removeItem('test');
    return true;
  } catch {
    return false;
  }
};