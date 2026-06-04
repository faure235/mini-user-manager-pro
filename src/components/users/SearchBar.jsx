import { FaSearch } from 'react-icons/fa';
function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-bar">
      <FaSearch />
      <input type="text" placeholder="Recherche par nom ou email..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
    </div>
  );
}
export default SearchBar;
