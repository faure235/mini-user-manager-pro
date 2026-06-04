import { MdLightMode, MdDarkMode } from 'react-icons/md';
function DarkModeToggle({ darkMode, setDarkMode }) {
  return (
    <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? <MdLightMode /> : <MdDarkMode />}
    </button>
  );
}
export default DarkModeToggle;
