import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  const searchUser = async () => {
    const response = await fetch(
      `https://api.github.com/users/${username}`
    );
    const data = await response.json();
    setUser(data);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>GitHub User Search 🔍</h1>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={searchUser}>Search</button>

      {user && (
        <div>
          <h2>{user.name}</h2>
          <img src={user.avatar_url} width="100" />
          <p>Repos: {user.public_repos}</p>
        </div>
      )}
    </div>
  );
}

export default App;