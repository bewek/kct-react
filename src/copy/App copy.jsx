import { Link, Route, Routes } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Profile from "../pages/Profile";
import Navbar from "../pages/Navbar";
import PageNotFound from "../pages/PageNotFound";
import EditProfile from "../pages/profilePages/EditProfile";
import Setting from "../pages/profilePages/Setting";
import ChangePassword from "../pages/profilePages/ChangePassword";
import User from "../pages/User";
import UserDetail from "../pages/UserDetail";

const App = () => {
  return (
    <>
      <div style={{ paddingLeft: "30px" }}>
        <Routes>
          <Route element={<Navbar />}>
            <Route path={"/"} element={<Home />} />
            <Route path={"/about"} element={<About />} />
            <Route path={"/users"} element={<User />} />
            <Route path={"/users/:id"} element={<UserDetail />} />
          </Route>

          <Route path={"/profile"} element={<Profile />}>
            <Route index element={<EditProfile />} />
            <Route path="setting" element={<Setting />} />
            <Route path="changePassword" element={<ChangePassword />} />
          </Route>

          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
