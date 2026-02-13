import React from 'react';
import { ProductSearchProps } from "../../types/product";

export const ProductSearch: React.FC<ProductSearchProps> = ({ query, handleChange, handleSubmit }) => {

  return (
    <div className="products__search">
      <h3 className="products__search__title">Товары</h3>
      <form onSubmit={handleSubmit}>
        <div className="products__search__input">
          <input
            type="text"
            placeholder="Найти"
            value={query}
            onChange={handleChange}
            style={{ marginRight: 8 }}
            name="search"
          />
          <img className="products__search__input__icon" src="/images/icons/search-icon.svg" alt="search-icon"/>
        </div>
      </form>
    </div>
  );
};

export default ProductSearch;
