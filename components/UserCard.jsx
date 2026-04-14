function UserCard({ user }) {
  return (
    <div className="card">
      <img src={user.avatar_url} alt="profile" width="100" />
      <h2>{user.name || user.login}</h2>
      <p>Repositories: {user.public_repos}</p>
    </div>
  );
}

export default UserCard;