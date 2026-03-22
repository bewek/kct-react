import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import User from "./pages/User";
import Navbar from "./pages/Navbar";
import PageNotFound from "./pages/PageNotFound";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import Product from "./pages/Product";
import Cart from "./pages/Cart";

const App = () => {
  return (
    <>
      <div>
        <Routes>
          {/* <Route element={<Navbar />}> */}
          <Route>
            <Route path={"/"} element={<Home />} />
            <Route path={"/product"} element={<Product />} />
            <Route path={"/cart"} element={<Cart />} />
            <Route path={"/about"} element={<About />} />
            <Route path={"/users"} element={<User />} />
            <Route path={"/addUser"} element={<AddUser />} />
            <Route path={"/editUser/:id"} element={<EditUser />} />
          </Route>

          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
