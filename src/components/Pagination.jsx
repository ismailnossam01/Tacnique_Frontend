import { ChevronLeft, ChevronRight } from 'lucide-react';

const pageSizes = [10, 25, 50, 100];

export default function Pagination({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const lastItem = Math.min(totalItems, currentPage * pageSize);

  return (
    <div className="pagination">
      <p>
        Showing <strong>{firstItem}</strong>-<strong>{lastItem}</strong> of{' '}
        <strong>{totalItems}</strong>
      </p>

      <div className="pagination__controls">
        <label>
          Rows
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
          >
            {pageSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <button
          className="button secondary"
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft size={17} aria-hidden="true" />
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="button secondary"
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
          <ChevronRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
