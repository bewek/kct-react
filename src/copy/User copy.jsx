import { Link } from "react-router";

const User = () => {
  const userData = [
    { id: 1, name: "John" },
    { id: 2, name: "Sam" },
    { id: 3, name: "Peter" },
  ];
  return (
    <div>
      <h1>User List</h1>

      {userData.map((user) => (
        <div>
          <Link to={`/users/${user.id}`}>
            <h1>{user.name}</h1>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default User;
