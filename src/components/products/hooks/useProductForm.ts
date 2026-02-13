import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Product } from './useProductSearch';

type SortColumn = 'title' | 'brand' | 'sku' | 'rating' | 'price' | '';
type SortDir = 'asc' | 'desc';

export const useProductForm = (products: Product[], pageSize = 5) => {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortColumn>('');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const headerCheckboxRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    localStorage.setItem('product.sortBy', sortBy);
    localStorage.setItem('product.sortDir', sortDir);
  }, [sortBy, sortDir]);


  const readStoredSort = useCallback(() => {
    const sortByStorage = localStorage.getItem('product.sortBy') as SortColumn | null;
    const sortByDirStorage = localStorage.getItem('product.sortDir');
    const validCols: SortColumn[] = ['title', 'brand', 'sku', 'rating', 'price', ''];

    const sortBy: SortColumn = sortByStorage && validCols.includes(sortByStorage) ? sortByStorage : '';
    const sortDir: SortDir = sortByDirStorage === 'desc' ? 'desc' : 'asc';

    return { sortBy, sortDir };
  }, []);

  const initialSort = readStoredSort();

  useEffect(() => {
    setSortBy(initialSort.sortBy);
    setSortDir(initialSort.sortDir);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const sortedProducts = useMemo(() => {
    if (!sortBy) return products;
    const copy = [...products];
    copy.sort((a, b) => {
      const av: any = (a as any)[sortBy];
      const bv: any = (b as any)[sortBy];
      if (av == null && bv == null) return 0;
      if (av == null) return sortDir === 'asc' ? -1 : 1;
      if (bv == null) return sortDir === 'asc' ? 1 : -1;
      if (typeof av === 'string' && typeof bv === 'string') {
        const res = av.localeCompare(bv, undefined, { sensitivity: 'base' });
        return sortDir === 'asc' ? res : -res;
      }
      const na = Number(av);
      const nb = Number(bv);
      if (!isNaN(na) && !isNaN(nb)) {
        return sortDir === 'asc' ? na - nb : nb - na;
      }
      const res = String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? res : -res;
    });
    return copy;
  }, [products, sortBy, sortDir]);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = useMemo(() => Math.max(1, Math.ceil(sortedProducts.length / pageSize)), [sortedProducts.length, pageSize]);

  useEffect(() => {
    setCurrentPage(prev => Math.max(1, Math.min(prev, totalPages)));
  }, [totalPages]);

  const goToPage = (page: number) => {
    const p = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(p);
  };

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedProducts.slice(start, start + pageSize);
  }, [sortedProducts, currentPage, pageSize]);

  const startIndex = useMemo(() => {
    return Math.min(sortedProducts.length, (currentPage - 1) * pageSize + 1);
  }, [sortedProducts.length, currentPage, pageSize]);

  const endIndex = useMemo(() => {
    return Math.min(sortedProducts.length, (currentPage - 1) * pageSize + paginatedProducts.length)
  }, [sortedProducts.length, currentPage, pageSize, paginatedProducts.length]);

  const visibleIds = useMemo(() => {
    return paginatedProducts.map(p => p.id)
  }, [paginatedProducts]);

  const selectedVisibleCount = useMemo(() => visibleIds.filter(id => selectedIds.has(id)).length, [visibleIds, selectedIds]);
  const visibleCount = visibleIds.length;
  const allVisibleSelected = visibleCount > 0 && selectedVisibleCount === visibleCount;


  const toggleSelect = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    const visible = paginatedProducts.map(p => p.id);
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (checked) {
        visible.forEach(id => next.add(id));
      } else {
        visible.forEach(id => next.delete(id));
      }
      return next;
    });
  };

  const formatPrice = useCallback((value: any) => {
    let priceMain: string | null = null;
    let priceKopecs = '00';
    if (value != null) {
      const num = Number(value);
      if (!isNaN(num)) {
        const fixed = num.toFixed(2);
        const parts = fixed.split('.');
        priceMain = parts[0];
        priceKopecs = parts[1] ?? '00';
      } else {
        const s = String(value);
        if (s.includes('.')) {
          const parts = s.split('.');
          priceMain = parts[0];
          priceKopecs = (parts[1] || '0').padEnd(2, '0').slice(0, 2);
        } else {
          priceMain = s;
          priceKopecs = '00';
        }
      }
    }
    return { priceMain, priceKopecs };
  }, []);

  const paginatedProductsFormatted = useMemo(() => {
    return paginatedProducts.map(p => {
      const { priceMain, priceKopecs } = formatPrice((p as any).price);
      return {
        ...p,
        priceMain,
        priceKopecs,
      } as Product & { priceMain: string | null; priceKopecs: string };
    });
  }, [paginatedProducts, formatPrice]);

  const renderPageButtons = useCallback(() => {
    const maxButtons = 5;
    if (totalPages <= maxButtons) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    let start = Math.max(1, currentPage - Math.floor(maxButtons / 2));
    let end = start + maxButtons - 1;
    if (end > totalPages) {
      end = totalPages;
      start = end - maxButtons + 1;
    }
    const pages: number[] = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [totalPages, currentPage]);

  const toggleSort = (column: Exclude<SortColumn, ''>) => {
    if (sortBy === column) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortDir('asc');
    }
  };

  const renderSortIndicator = (column: SortColumn) => {
    if (!column || sortBy !== column) return null;
    return sortDir === 'asc' ? ' ▲' : ' ▼';
  };

  return {
    sortBy,
    sortDir,
    toggleSort,
    renderSortIndicator,
    sortedProducts,
    setSortBy,
    setSortDir,
    paginatedProducts,
    paginatedProductsFormatted,
    currentPage,
    pageSize,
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
  } as const;
};
