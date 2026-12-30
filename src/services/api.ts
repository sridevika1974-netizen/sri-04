import type { AuthUser } from '../features/auth/AuthView';
import type { SavedComparison } from '../types/civicard';

export interface UserBackendState {
  user: AuthUser;
  savedServices: string[];
  comparisons: SavedComparison[];
}

export interface ApiResult<T> {
  data: T | null;
  error?: string;
  offline?: boolean;
}

async function apiRequestWithStatus<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, {
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
      ...options,
    });
    if (!res.ok) {
      let errorMsg = `Request failed (${res.status})`;
      try {
        const errBody = (await res.json()) as { error?: string };
        if (errBody?.error) errorMsg = errBody.error;
      } catch {
        // ignore parse failure
      }
      return { data: null, error: errorMsg };
    }
    return { data: (await res.json()) as T };
  } catch {
    return { data: null, offline: true };
  }
}

async function apiRequest<T>(
  path: string,
  options?: RequestInit
): Promise<T | null> {
  const result = await apiRequestWithStatus<T>(path, options);
  return result.data;
}

export async function loginUserApi(payload: {
  email: string;
  password?: string;
  fullName?: string;
  province?: string;
  isDemo?: boolean;
}): Promise<ApiResult<UserBackendState>> {
  return apiRequestWithStatus<UserBackendState>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function registerUserApi(payload: {
  fullName: string;
  email: string;
  province: string;
  password: string;
}): Promise<ApiResult<UserBackendState>> {
  return apiRequestWithStatus<UserBackendState>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchUserStateApi(
  email: string
): Promise<UserBackendState | null> {
  return apiRequest<UserBackendState>(
    `/api/user/state?email=${encodeURIComponent(email)}`
  );
}

export async function updateUserProfileApi(payload: {
  currentEmail: string;
  email: string;
  fullName: string;
  province: string;
}): Promise<UserBackendState | null> {
  return apiRequest<UserBackendState>('/api/users/profile', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function toggleSavedServiceApi(
  email: string,
  serviceId: string
): Promise<{ savedServices: string[] } | null> {
  return apiRequest<{ savedServices: string[] }>('/api/services/saved/toggle', {
    method: 'POST',
    body: JSON.stringify({ email, serviceId }),
  });
}

export async function saveComparisonApi(payload: {
  email: string;
  id: string;
  title: string;
  serviceIds: string[];
  createdAt: string;
}): Promise<{ comparisons: SavedComparison[] } | null> {
  return apiRequest<{ comparisons: SavedComparison[] }>('/api/comparisons', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteComparisonApi(
  email: string,
  comparisonId: string
): Promise<{ comparisons: SavedComparison[] } | null> {
  return apiRequest<{ comparisons: SavedComparison[] }>(
    `/api/comparisons/${encodeURIComponent(comparisonId)}?email=${encodeURIComponent(email)}`,
    { method: 'DELETE' }
  );
}
