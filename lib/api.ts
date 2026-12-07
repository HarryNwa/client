// // lib/api.ts

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// /**
//  * A custom error class for handling API errors cleanly.
//  */
// export class ApiError extends Error {
//   status: number;
//   data: any;

//   constructor(status: number, message: string, data: any = null) {
//     super(message);
//     this.status = status;
//     this.data = data;
//     this.name = 'ApiError';
//   }
// }

// /**
//  * Enterprise-grade fetch wrapper that handles Authentication and JSON parsing safely.
//  * Can be used in both Client Components ('use client') and Server Components.
//  */
// export async function fetchWithAuth<T = any>(
//   endpoint: string,
//   options: RequestInit = {}
// ): Promise<T> {
  
//   // 1. Safely get the token only if we are running in the browser
//   let token: string | null = null;
//   if (typeof window !== 'undefined') {
//     token = localStorage.getItem('access_token');
//   }

//   // 2. Merge headers
//   const headers = new Headers(options.headers || {});
//   if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
//     headers.set('Content-Type', 'application/json');
//   }
//   if (token) {
//     headers.set('Authorization', `Bearer ${token}`);
//   }

//   // 3. Make the request
//   const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//     ...options,
//     headers,
//   });

//   // 4. Handle Unauthorized (Token expired/invalid)
//   if (response.status === 401) {
//     if (typeof window !== 'undefined') {
//       localStorage.removeItem('access_token');
//       // Force redirect to login
//       window.location.href = '/login';
//     }
//     throw new ApiError(401, 'Unauthorized. Please log in again.');
//   }

//   // 5. Handle empty responses (like 204 No Content)
//   if (response.status === 204) {
//     return {} as T;
//   }

//   // 6. Parse JSON safely
//   let data;
//   try {
//     data = await response.json();
//   } catch (error) {
//     // If it's not JSON, return text or empty object
//     data = { message: await response.text() }; 
//   }

//   // 7. Handle other API errors
//   if (!response.ok) {
//     const errorMessage = data?.message || data?.error || 'An unexpected error occurred';
//     throw new ApiError(response.status, errorMessage, data);
//   }

//   return data as T;
// }





// lib/api.ts

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const USE_MOCK_API = process.env.NEXT_PUBLIC_USE_MOCK_API === 'true';

export class ApiError extends Error {
  status: number;
  data: any;
  constructor(status: number, message: string, data: any = null) {
    super(message);
    this.status = status;
    this.data = data;
    this.name = 'ApiError';
  }
}

export async function fetchWithAuth<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  // MOCK API INTERCEPTOR
  if (USE_MOCK_API) {
    console.log(`[MOCK API] Intercepted request to: ${endpoint}`);
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
    
    // Simulate a successful response based on the endpoint
    if (endpoint.includes('/login')) {
      return { accessToken: 'mock_jwt_token_12345', role: 'BUYER' } as T;
    }
    return {} as T; 
  }

  let token: string | null = null;
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('access_token');
  }

  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });

    if (response.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
        window.location.href = '/login';
      }
      throw new ApiError(401, 'Unauthorized.');
    }

    if (response.status === 204) return {} as T;

    let data;
    try {
      data = await response.json();
    } catch {
      data = { message: await response.text() };
    }

    if (!response.ok) {
      throw new ApiError(response.status, data?.message || data?.error || 'Error', data);
    }

    return data as T;

  } catch (error) {
    // If the backend is completely unreachable (Failed to fetch)
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      console.warn("Backend unreachable. If you are developing the UI, set NEXT_PUBLIC_USE_MOCK_API=true in .env.local");
    }
    throw error;
  }
}