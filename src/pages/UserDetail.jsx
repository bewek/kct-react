import React from "react";
import { Link, useParams } from "react-router";

const UserDetail = () => {
  const data = useParams();
  console.log(data);
  return (
    <div>
      <h1>User Detail Page</h1>

      <h2>User ID is : {data.id}</h2>

      <Link to={"/users"}>Back</Link>
    </div>
  );
};

export default UserDetail;
