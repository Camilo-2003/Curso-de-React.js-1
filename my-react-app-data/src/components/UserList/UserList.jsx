import { useState, useEffect } from 'react';
import '../Styles/style-data.css';
const UserList = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((data) => setUsers(data))
        .catch((error) => console.error("Error Fetching data: " + error))
    }, [])

    return (
        <div className='dinamic'>
            <h3>Datos Dinámicos</h3>
            <h2>Lista de usuarios</h2>
            <ul>
                {
                    users.map((user) => (
                    <li key={user.id}>Name: <span>{user.name}</span>Phone: <span>{user.phone}</span></li>
                    ))
                }
            </ul>
        </div>
    )
}

export default UserList