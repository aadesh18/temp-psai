// Centralized mock-data mode control
// Reads from localStorage (runtime toggle) or Vite env (VITE_USE_MOCK_DATA)
export const isMockEnabled = (): boolean => {
  try {
    if (typeof window !== 'undefined') {
      const v = window.localStorage.getItem('useMockData');
      if (v !== null) return v === 'true';
    }
  } catch {}
  // Fallback to build-time env
  // Note: import.meta.env values are string | boolean depending on definition
  const envVal = (import.meta as any)?.env?.VITE_USE_MOCK_DATA;
  if (typeof envVal === 'string') return envVal === 'true';
  if (typeof envVal === 'boolean') return envVal;
  // Default to true in development to keep mocks visible while building features
  return true;
};

export const setMockEnabled = (enabled: boolean) => {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('useMockData', String(enabled));
    }
  } catch {}
};
