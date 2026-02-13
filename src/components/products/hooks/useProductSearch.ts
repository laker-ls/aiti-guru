import React, { useEffect, useState } from 'react';
import { useProductApi } from "./useProductApi";
import { CreateProductData } from "../../../types/productApi";

export type Product = {
  id: number;
  title: string;
  brand: string;
  sku: string;
  rating: number;
  price: number;
  category: string;
  thumbnail: string;
};

export const useProductSearch = (setToast: React.Dispatch<React.SetStateAction<string>>) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { isLoading, error, products, fetchProductAll, fetchProductsSearch, fetchProductAdd } = useProductApi();

  useEffect(() => {
    handleRefresh();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleRefresh = () => {
    fetchProductAll().then();
  };

  const handleChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSubmitSearch = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!searchQuery) {
      fetchProductAll().then();
      return;
    }

    const trimmed = searchQuery.trim();
    fetchProductsSearch(trimmed).then();
  };

  const handleCreate = async (data: CreateProductData) => {
    let success = false;

    fetchProductAdd(data).then(() => {
      fetchProductAll().then();
      success = true;
    }).finally(() => {
      setToast(success ? 'Товар добавлен' : 'Ошибка при добавлении товара');
      window.setTimeout(() => setToast(''), 3000);
    });
  };

  return {
    isLoading,
    products,
    error,
    handleRefresh,
    handleChangeSearch,
    handleSubmitSearch,
    handleCreate,
    searchQuery,
  };
};
