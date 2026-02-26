const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export async function adminFetch(path: string, options?: RequestInit) {
  const password = sessionStorage.getItem('priv_admin_session');
  if (!password) throw new Error('Not authenticated');
  
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Password': password,
      ...options?.headers,
    },
  });
  
  if (res.status === 401) {
    sessionStorage.removeItem('priv_admin_session');
    window.location.href = '/admin/login';
    throw new Error('Unauthorized');
  }
  
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function adminLogin(password: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/admin/stats`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Password': password,
      },
    });
    
    if (res.ok) {
      sessionStorage.setItem('priv_admin_session', password);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function adminLogout() {
  sessionStorage.removeItem('priv_admin_session');
  window.location.href = '/admin/login';
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return !!sessionStorage.getItem('priv_admin_session');
}