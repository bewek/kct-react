import React, { useState } from "react";
import { useNavigate } from "react-router";

const AddUser = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    const url = "http://localhost:3000/users";
    let response = await fetch(url, {
      method: "Post",
      body: JSON.stringify({ firstName, lastName, age, gender, email }),
    });

    response = await response.json();

    if (response) {
      alert("User Created");
      navigate("/users");
    } else {
      alert("Failed");
    }
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Add User</h1>
      <input
        type="text"
        placeholder="Enter Firstname"
        onChange={(e) => setFirstName(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        placeholder="Enter Lastname"
        onChange={(e) => setLastName(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        placeholder="Enter age"
        onChange={(e) => setAge(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        placeholder="Enter Gender"
        onChange={(e) => setGender(e.target.value)}
      />
      <br /> <br />
      <input
        type="text"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /> <br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default AddUser;
