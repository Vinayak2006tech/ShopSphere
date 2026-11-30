import { Product, Order, User, SystemHealthResponse, NotificationLog } from './types';

export const BASE_URL = (import.meta.env.VITE_GATEWAY_URL || '').replace(/\/$/, '');

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('shopsphere_access_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

// Helper for robust response handling
async function handleResponse<T = any>(res: Response, fallbackError: string): Promise<T> {
  const contentType = res.headers.get('content-type') || '';
  let data: any = null;

  if (contentType.includes('application/json')) {
    try {
      data = await res.json();
    } catch {
      data = null;
    }
  } else {
    try {
      const text = await res.text();
      data = { error: text.trim() };
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    if (res.status === 429) {
      const msg = data?.error || 'Too Many Requests';
      throw new Error(
        msg.includes('Too Many Requests')
          ? 'The server is temporarily rate-limited or waking up from hibernation on Render. Please wait a moment and try again.'
          : msg
      );
    }
    throw new Error(data?.error || data?.message || fallbackError);
  }

  return data?.data !== undefined ? data.data : data;
}

// 1. Auth API
export async function registerUser(payload: { email: string; password: string; name: string }) {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res, 'Registration failed');
}

export async function loginUser(payload: { email: string; password: string }) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res, 'Login failed');
}

export async function verifyToken(token: string) {
  const res = await fetch(`${BASE_URL}/api/auth/verify-token`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res, 'Token verification failed');
}

// 2. Product API
import { filterFallbackProducts, getFallbackCategories, FALLBACK_PRODUCTS } from './data/fallbackProducts';

export async function fetchProducts(params?: { category?: string; search?: string; sort?: string }): Promise<Product[]> {
  try {
    const base = BASE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
    const url = new URL(`${base}/api/products`);
    if (params?.category && params.category !== 'All') {
      url.searchParams.append('category', params.category);
    }
    if (params?.search) {
      url.searchParams.append('search', params.search);
    }
    if (params?.sort) {
      url.searchParams.append('sort', params.sort);
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout

    const res = await fetch(url.toString(), { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn(`[ShopSphere] Product service returned ${res.status}. Falling back to curated catalog cache.`);
      return filterFallbackProducts(params);
    }

    const data = await res.json();
    if (data?.data?.products && Array.isArray(data.data.products) && data.data.products.length > 0) {
      return data.data.products;
    }
    return filterFallbackProducts(params);
  } catch (err: any) {
    console.warn(`[ShopSphere] Network/Gateway error fetching products: ${err.message}. Serving curated catalog cache.`);
    return filterFallbackProducts(params);
  }
}

export async function fetchCategories(): Promise<{ name: string; count: number }[]> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${BASE_URL}/api/categories`, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) return getFallbackCategories();
    const data = await res.json();
    if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
      return data.data;
    }
    return getFallbackCategories();
  } catch {
    return getFallbackCategories();
  }
}

export async function fetchProductById(id: string): Promise<Product> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`${BASE_URL}/api/products/${id}`, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error('Product not found in live service');
    const data = await res.json();
    return data.data;
  } catch {
    const fallback = FALLBACK_PRODUCTS.find((p) => p.id === id || p.slug === id);
    if (fallback) return fallback;
    throw new Error('Product not found');
  }
}

// 3. Order API
export async function createOrder(payload: {
  items: { productId: string; productName: string; price: number; quantity: number; imageUrl?: string }[];
  shippingAddress: { street: string; city: string; state: string; postalCode: string; country: string };
  customerName?: string;
  customerEmail?: string;
}): Promise<Order> {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  return handleResponse(res, 'Order creation failed');
}

export async function fetchUserOrders(): Promise<Order[]> {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    headers: getAuthHeaders(),
  });
  const data = await handleResponse(res, 'Failed to fetch orders');
  return data || [];
}

// 4. Notifications API (for demo previewing)
export async function fetchNotificationLogs(): Promise<NotificationLog[]> {
  const res = await fetch(`${BASE_URL}/api/notifications`, {
    headers: getAuthHeaders(),
  });
  const data = await res.json();
  if (!res.ok) return [];
  return data.data || [];
}

// 5. System Health API
export async function fetchSystemHealth(): Promise<SystemHealthResponse> {
  const res = await fetch(`${BASE_URL}/health`);
  return await res.json();
}
