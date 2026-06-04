import { useState, useEffect } from 'react';
import Header from './components/common/Header';
import DarkModeToggle from './components/common/DarkModeToggle';
import UserList from './components/users/UserList';
import UserForm from './components/users/UserForm';
import SearchBar from './components/users/SearchBar';
import Pagination from './components/pagination/Pagination';
import LoadingSpinner from './components/common/LoadingSpinner';
import { fetchUsers } from './services/api';
import useLocalStorage from './hooks/useLocalStorage';
import useDebounce from './hooks/useDebounce';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const savedUsers = localStorage.getItem('app_users');
        if (savedUsers) {
          setUsers(JSON.parse(savedUsers));
        } else {
          const apiUsers = await fetchUsers();
          setUsers(apiUsers);
          localStorage.setItem('app_users', JSON.stringify(apiUsers));
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (users.length > 0) localStorage.setItem('app_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [users, debouncedSearch]);

  const addUser = (newUser) => setUsers(prev => [{ ...newUser, id: Date.now() }, ...prev]);
  const deleteUser = (id) => { if (window.confirm('Supprimer ?')) setUsers(prev => prev.filter(u => u.id !== id)); };
  const updateUser = (updatedUser) => setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-container">❌ {error}</div>;

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Header />
      <div className="controls">
        <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>
      <UserForm onAdd={addUser} existingEmails={users.map(u => u.email)} />
      <UserList users={currentUsers} onDelete={deleteUser} onUpdate={updateUser} />
      {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />}
      <div className="info-bar">👥 {filteredUsers.length} utilisateur(s) trouvé(s) sur {users.length} total</div>
    </div>
  );
}

export default App;
