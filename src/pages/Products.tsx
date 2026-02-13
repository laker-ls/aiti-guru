import React from 'react';
import { ProductsForm } from "../components/products/ProductsForm";
import ProductSearch from "../components/products/ProductSearch";
import { useProductSearch } from "../components/products/hooks/useProductSearch";
import ProductCreate from "../components/products/ProductCreate";
import { Toast } from "../components/utils/Toast";

const Products: React.FC = () => {
  const [createOpen, setCreateOpen] = React.useState<boolean>(false);
  const [toast, setToast] = React.useState<string>('');

  const handleCreateClose = () => {
    setCreateOpen(false);
  }

  const {
    products,
    isLoading,
    error,
    searchQuery,
    handleRefresh,
    handleChangeSearch,
    handleSubmitSearch,
    handleCreate,
  } = useProductSearch(setToast);

  return (
    <div className="products">
      <ProductSearch
        query={searchQuery}
        handleChange={handleChangeSearch}
        handleSubmit={handleSubmitSearch}
      />

      <ProductsForm
        products={products}
        isLoading={isLoading}
        error={error}
        handleRefresh={handleRefresh}
        onAddClick={() => setCreateOpen(true)}
      />

      <ProductCreate open={createOpen} handleCreateClose={handleCreateClose} handleCreate={handleCreate}/>

      <Toast message={toast} />
    </div>
  );
};

export default Products;
