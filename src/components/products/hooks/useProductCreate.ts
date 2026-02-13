import React, { useRef, useState } from 'react';
import { ProductCreateData } from "../../../types/product";

export const useProductCreate = (
  open: boolean,
  handleCreateClose: () => void,
  handleCreate: (data: ProductCreateData) => void
) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState<string>('');
  const [brand, setBrand] = useState('');
  const [sku, setSku] = useState('');
  const [error, setError] = useState('');

  const overlayRef = useRef<HTMLDivElement | null>(null);

  const handleOverlayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) {
      handleCreateClose();
    }
  };

  React.useEffect(() => {
    if (!open) {
      setTitle('');
      setPrice('');
      setBrand('');
      setSku('');
      setError('');
    }
  }, [open]);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    const p = Number(price);
    if (Number.isNaN(p) || p < 0) {
      setError('Price must be a valid non-negative number');
      return;
    }

    const data: ProductCreateData = {
      title: title.trim(),
      price: p,
      brand: brand.trim() || undefined,
      sku: sku.trim() || undefined,
    };

    try {
      handleCreate(data);
    } catch (err) {
      setError('Create failed');
      return;
    }

    handleCreateClose();
  };

  return {
    title,
    setTitle,
    price,
    setPrice,
    brand,
    setBrand,
    sku,
    setSku,
    error,
    handleSubmit,
    overlayRef,
    handleOverlayMouseDown,
  } as const;
};

export default useProductCreate;
