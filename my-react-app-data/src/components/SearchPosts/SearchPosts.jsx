import { useState, useEffect } from "react";
const SearchPosts = () => {
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${query}`)
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error Fetching data: " + error));
  }, [query])

  return (
    <div>
      <h1>lista de Usuarios</h1>
      <input 
      type="text" 
      placeholder="Buscar por titulo"
      value={query}
      onChange={(evento) => setQuery(evento.target.value)}
      />
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default SearchPosts;
