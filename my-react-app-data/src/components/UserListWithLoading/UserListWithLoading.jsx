import { useState, useEffect } from "react";
import "../Styles/style-data.css";
const UserList = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        if (!response.ok) {
            throw new Error("Error al obtener los datos");
        }
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (isLoading) {
    return <p>Cargando...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="dinamic">
      <h3>Datos Dinámicos</h3>
      <h2>Lista de usuarios</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            Name: <span>{user.name}</span>Phone: <span>{user.phone}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
