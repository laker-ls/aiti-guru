import React from "react";
import { Product } from './hooks/useProductSearch';
import { useProductForm } from './hooks/useProductForm';
import { Thumbnail } from './components/Thumbnail';

type DerivedProduct = Product & { priceMain: string | null; priceKopecs: string; isLowRating?: boolean };

type ProductsFormProps = {
  products: Product[];
  isLoading?: boolean;
  error?: string;
  handleRefresh: () => void;
  onAddClick?: () => void;
};

export const ProductsForm: React.FC<ProductsFormProps> = ({
  products,
  isLoading = false,
  error = '',
  handleRefresh = () => {},
  onAddClick
}) => {
  const {
    toggleSort,
    renderSortIndicator,
    paginatedProductsFormatted,
    currentPage,
    totalPages,
    goToPage,
    renderPageButtons,
    startIndex,
    endIndex,
    selectedIds,
    toggleSelect,
    handleSelectAll,
    selectAll,
    selectedVisibleCount,
    visibleCount,
    allVisibleSelected,
    headerCheckboxRef,
    sortedProducts,
  } = useProductForm(products);

  return (
    <div className="products__form">
      <div className="products__form__header">
        <h2>Все позиции</h2>
        {error && <p className="error">{error}</p>}
        <div className="products__form__header__btns">
          <button className="products__form__header__btns__refresh-btn" onClick={handleRefresh} disabled={isLoading}>
            <img src="/images/icons/refresh-icon.svg" alt="refresh-icon"/>
          </button>
          {onAddClick &&
            <button className="products__form__header__btns__add-btn" onClick={onAddClick} disabled={isLoading}>
              <img src="/images/icons/plus-circle-icon.svg" alt="plus-circle-icon"/> Добавить
            </button>}
        </div>
      </div>

      <div className="products__form__grid" role="table" aria-label="Products">
        <div className="products__form__grid__header" role="rowgroup">
          <div role="row" className="products__form__grid__row products__form__grid__header__row">
            <div role="columnheader" className="products__form__grid__cell--checkbox">
              <label className="products__form__grid__checkbox">
                <input
                  ref={headerCheckboxRef}
                  type="checkbox"
                  checked={selectAll}
                  aria-checked={selectedVisibleCount > 0
                  && selectedVisibleCount < visibleCount ? 'mixed' : allVisibleSelected ? 'true' : 'false'}
                  onChange={e => handleSelectAll(e.target.checked)}
                />
                <span className="products__form__grid__checkbox__box" aria-hidden="true"/>
              </label>
            </div>
            <div role="columnheader" className="sortable" onClick={() => toggleSort('title')}>
              <span>Наименование{renderSortIndicator('title')}</span>
            </div>
            <div role="columnheader" className="products__form__grid__cell--brand sortable"
                 onClick={() => toggleSort('brand')}>
              <span>Вендор{renderSortIndicator('brand')}</span>
            </div>
            <div role="columnheader" className="products__form__grid__cell--sku sortable"
                 onClick={() => toggleSort('sku')}>
              <span>Артикул{renderSortIndicator('sku')}</span>
            </div>
            <div role="columnheader" className="products__form__grid__cell--rating sortable"
                 onClick={() => toggleSort('rating')}>
              <span>Оценка{renderSortIndicator('rating')}</span>
            </div>
            <div role="columnheader" className="products__form__grid__cell--price sortable"
                 onClick={() => toggleSort('price')}>
              <span>Цена, ₽{renderSortIndicator('price')}</span>
            </div>
            <div role="columnheader"></div>
          </div>
        </div>

        <div className="products__form__grid__body" role="rowgroup">
          {paginatedProductsFormatted.map((p: DerivedProduct) => {
            const isLowRating = !!p.isLowRating || (p.rating ?? 0) < 3;
            const isSelected = selectedIds.has(p.id);
            const rowClass = [isLowRating ? 'low-rating' : '', isSelected ? 'selected' : ''].join(' ').trim();

            return (
              <div key={p.id} role="row" className={`products__form__grid__row ${rowClass}`}>
                <div role="cell" className="products__form__grid__cell--checkbox">
                  <label className="products__form__grid__checkbox">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(p.id)}
                      onChange={() => toggleSelect(p.id)}
                    />
                    <span className="products__form__grid__checkbox__box" aria-hidden="true"/>
                  </label>
                </div>
                <div role="cell" className="products__form__grid__cell--title">
                  <Thumbnail src={p.thumbnail} alt={p.title} />
                  <div className="products__form__grid__cell--sub-title">
                    <span>{p.title}</span>
                    <span className="products__form__grid__body__category">{p.category}</span></div>
                </div>
                <div role="cell" className="products__form__grid__cell--brand">{p.brand || '-'}</div>
                <div role="cell" className="products__form__grid__cell--sku">{p.sku}</div>
                <div role="cell" className="products__form__grid__cell--rating">
                  {p.rating ? (
                    <>
                      <span className={isLowRating ? '--low-rating' : ''}>{p.rating}</span>
                      /5
                    </>
                  ) : '-'}
                </div>
                <div role="cell" className="products__form__grid__cell--price">
                  {p.priceMain != null ? (
                    <>{p.priceMain}<span className="products__form__grid__cell--kopecs">,{p.priceKopecs}</span></>
                  ) : '-'}
                </div>
                <div role="cell" className="products__form__grid__cell--action">
                  <button type="button" className="btn--action-plus">
                    <img src="/images/icons/plus-icon.svg" alt="plus-icon"/>
                  </button>
                  <button type="button" className="btn--action-more">
                    <img src="/images/icons/dots-circle-icon.svg" alt="dots-circle-icon"/>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="products__form__pagination">
        <div className="ml-auto">
          Показано <span className="black-text">{startIndex}–{endIndex}</span> из <span
          className="black-text">{sortedProducts.length}</span>
        </div>
        <div className="products__form__pagination__buttons">
          <button
            type="button"
            className="products__form__pagination__buttons__prev"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Предыдущая страница"
          >
            <img src="/images/icons/caret-left.svg" alt="caret-left"/>
          </button>

          {renderPageButtons().map(page => (
            <button
              key={page}
              type="button"
              className={(page === currentPage ? '--current' : '')}
              onClick={() => goToPage(page)}
              disabled={page === currentPage}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            className="products__form__pagination__buttons__next"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Следующая страница"
          >
            <img src="/images/icons/caret-right.svg" alt="caret-right"/>
          </button>
        </div>
      </div>
      {isLoading ? (
        <div className="progress-bar">
          <img src="/images/icons/refresh-black-icon.svg" alt="progress-bar" width={140}/>
        </div>
      ) : null}
    </div>
  );
}
