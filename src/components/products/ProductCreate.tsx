import React from 'react';
import useProductCreate from './hooks/useProductCreate';
import { ProductCreateProps } from "../../types/product";

export const ProductCreate: React.FC<ProductCreateProps> = ({ open, handleCreateClose, handleCreate }) => {
  const {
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
  } = useProductCreate(open, handleCreateClose, handleCreate);

  if (!open) return null;

  return (
    <div ref={overlayRef} onMouseDown={handleOverlayMouseDown} role="dialog" aria-modal="true"
         className="product-add__overlay">
      <div className="card product-add__dialog">
        <h3 className="product-add__title">Добавить товар</h3>
        <form onSubmit={handleSubmit}>
          <div className="product-add__form-row product-add__form-row--spaced">
            <label className="product-add__label">Наименование*</label>
            <input autoFocus className="product-add__input" value={title} onChange={e => setTitle(e.target.value)}
                   required/>
          </div>

          <div className="product-add__form-row product-add__form-row--spaced">
            <label className="product-add__label">Цена*</label>
            <input className="product-add__input" value={price} onChange={e => setPrice(e.target.value)} type="number"
                   step="0.01" min="0" required/>
          </div>

          <div className="product-add__form-row product-add__form-row--spaced">
            <label className="product-add__label">Вендор</label>
            <input className="product-add__input" value={brand} onChange={e => setBrand(e.target.value)}/>
          </div>

          <div className="product-add__form-row product-add__form-row--spaced">
            <label className="product-add__label">Артикул</label>
            <input className="product-add__input" value={sku} onChange={e => setSku(e.target.value)}/>
          </div>

          {error && <div className="product-add__error" style={{ marginBottom: 8 }}>{error}</div>}

          <div className="product-add__actions">
            <button type="button" className="product-add__btn product-add__btn--ghost"
                    onClick={handleCreateClose}>Отмена
            </button>
            <button type="submit" className="product-add__btn product-add__btn--primary">Создать</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductCreate;
