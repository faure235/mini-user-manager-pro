import { useState } from 'react';
import { FaUserPlus } from 'react-icons/fa';
function UserForm({ onAdd, existingEmails }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});
  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Nom requis';
    if (!email.trim()) newErrors.email = 'Email requis';
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Email invalide';
    else if (existingEmails.includes(email)) newErrors.email = 'Email déjà utilisé';
    if (!city.trim()) newErrors.city = 'Ville requise';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd({
      name: name.trim(),
      email: email.trim(),
      city: city.trim(),
      phone: phone.trim() || 'Non renseigné',
      avatar: `https://robohash.org/${Date.now()}?set=set3`,
    });
    setName(''); setEmail(''); setCity(''); setPhone('');
    setErrors({});
  };
  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h3><FaUserPlus /> Ajouter un utilisateur</h3>
      <input placeholder="Nom" value={name} onChange={e => setName(e.target.value)} />
      {errors.name && <span className="error">{errors.name}</span>}
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      {errors.email && <span className="error">{errors.email}</span>}
      <input placeholder="Ville" value={city} onChange={e => setCity(e.target.value)} />
      {errors.city && <span className="error">{errors.city}</span>}
      <input placeholder="Téléphone (optionnel)" value={phone} onChange={e => setPhone(e.target.value)} />
      <button type="submit">Ajouter</button>
    </form>
  );
}
export default UserForm;
