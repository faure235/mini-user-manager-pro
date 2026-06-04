import { ImSpinner9 } from 'react-icons/im';
import './LoadingSpinner.css';
function LoadingSpinner() {
  return (
    <div className="spinner-container">
      <ImSpinner9 className="spinner" />
      <p>Chargement des utilisateurs...</p>
    </div>
  );
}
export default LoadingSpinner;
