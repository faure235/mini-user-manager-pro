import axios from 'axios';
const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com', timeout: 5000 });
export const fetchUsers = async () => {
  try {
    const response = await api.get('/users');
    return response.data.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      city: user.address.city,
      phone: user.phone,
      avatar: `https://robohash.org/${user.id}?set=set3`,
      website: user.website,
    }));
  } catch (error) {
    throw new Error('Impossible de charger les utilisateurs. Vérifiez votre connexion.');
  }
};
