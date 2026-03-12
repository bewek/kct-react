import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const EditUser = () => {
  const { id } = useParams();

  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const url = "http://localhost:3000/users/" + id;

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    let response = await fetch(url);
    response = await response.json();
    setFirstName(response.firstName);
    setLastName(response.lastName);
    setAge(response.age);
    setGender(response.gender);
    setEmail(response.email);
  };

  const handleUpdate = async () => {
    let response = await fetch(url, {
      method: "Put",
      body: JSON.stringify({ firstName, lastName, age, gender, email }),
    });
    response = await response.json();

    if (response) {
      alert("User updated");
      navigate("/users");
    }
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Edit User</h1>
      <input
        type="text"
        value={firstName}
        placeholder="Enter Firstname"
        onChange={(e) => setFirstName(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        value={lastName}
        placeholder="Enter Lastname"
        onChange={(e) => setLastName(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        value={age}
        placeholder="Enter age"
        onChange={(e) => setAge(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        value={gender}
        placeholder="Enter Gender"
        onChange={(e) => setGender(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        value={email}
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /> <br />
      <button onClick={handleUpdate}>Submit</button>
    </div>
  );
};

export default EditUser;
