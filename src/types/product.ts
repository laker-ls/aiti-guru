import React from "react";

export type ProductSearchProps = {
  query: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.SubmitEvent) => void;
};

export type ProductCreateData = {
  title: string;
  price: number;
  brand?: string;
  sku?: string | number;
};

export type ProductCreateProps = {
  open: boolean;
  handleCreateClose: () => void;
  handleCreate: (data: ProductCreateData) => void;
};
