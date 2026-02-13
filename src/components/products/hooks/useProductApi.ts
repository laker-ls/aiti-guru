import { DUMMY_PRODUCTS_GET, DUMMY_PRODUCTS_SEARCH } from "../../../consts/dummyjson";
import { useState } from "react";
import { Product } from "./useProductSearch";
import { CreateProductData } from "../../../types/productApi";

export const useProductApi = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProductAll = async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch(DUMMY_PRODUCTS_GET);
      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || 'Failed to load products');
        setProducts([]);
        return;
      }

      setProducts(Array.isArray(data?.products) ? data.products : []);
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        return;
      }
      setError(err?.message || 'Error fetching products');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProductsSearch = async (query: string) => {
    setIsLoading(true);
    setError('');

    try {
      const url = `${DUMMY_PRODUCTS_SEARCH}?q=${query}`;
      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || 'Search failed');
        setProducts([]);
        return;
      }

      setProducts(Array.isArray(data?.products) ? data.products : []);
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      setError(err?.message || 'Search error');
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  }

  const fetchProductAdd = async (data: CreateProductData) => {

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch(`${DUMMY_PRODUCTS_GET}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) {
        setError(body?.message || 'Create failed');
      }
    } catch (err: any) {
      setError(err?.message || 'Error creating product');
    } finally {
      setIsLoading(false);
    }
  }

  return {
    isLoading,
    error,
    products,
    fetchProductAll,
    fetchProductsSearch,
    fetchProductAdd,
  }
}
