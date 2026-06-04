import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="pagination">
      <button disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}><FaChevronLeft /></button>
      {pages.map(page => <button key={page} className={page === currentPage ? 'active' : ''} onClick={() => onPageChange(page)}>{page}</button>)}
      <button disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}><FaChevronRight /></button>
    </div>
  );
}
export default Pagination;
