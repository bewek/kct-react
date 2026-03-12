import { Link, Outlet } from "react-router";

const Profile = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Profile Page</h1>

      <Link to={"/"}>Back to Home</Link>
      <div style={{ marginTop: "20px" }}>
        <Link to={""} style={{ margin: "20px", fontSize: "20px" }}>
          Edit Profile
        </Link>
        <Link to={"setting"} style={{ margin: "20px", fontSize: "20px" }}>
          Settings
        </Link>
        <Link
          to={"changePassword"}
          style={{ margin: "20px", fontSize: "20px" }}
        >
          Change Password
        </Link>
      </div>

      <Outlet />
    </div>
  );
};

export default Profile;
