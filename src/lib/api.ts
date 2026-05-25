export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export type ApiVendor = {
  id: number;
  userId?: number;
  farmName: string;
  city: string;
  phone?: string;
  description?: string | null;
  verified: boolean;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  products?: ApiProduct[];
};

export type ApiProduct = {
  id: number;
  vendorId: number;
  name: string;
  slug?: string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  image: string;
  description: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  vendor: {
    id: number;
    farmName: string;
    city: string;
    verified: boolean;
  };
};

type ProductFilters = {
  search?: string;
  category?: string;
  vendorId?: number;
};

async function readJson<T>(response: Response): Promise<T> {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export async function fetchProducts(filters: ProductFilters = {}) {
  const params = new URLSearchParams();

  if (filters.search) params.set("search", filters.search);
  if (filters.category && filters.category !== "All") {
    params.set("category", filters.category);
  }
  if (filters.vendorId) params.set("vendorId", String(filters.vendorId));

  const response = await fetch(`${API_URL}/api/products?${params.toString()}`);
  return readJson<{ products: ApiProduct[] }>(response);
}

export async function fetchProduct(id: string | number) {
  const response = await fetch(`${API_URL}/api/products/${id}`);
  return readJson<{ product: ApiProduct }>(response);
}

export async function fetchVendors() {
  const response = await fetch(`${API_URL}/api/vendor`);
  return readJson<{ vendors: ApiVendor[] }>(response);
}
