import { ArrowLeftCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../utils/axiosConfig";
import toast from "react-hot-toast";
import { useCustomHook } from "../contexts/ContextApi";
function Navbar() {
  const { user, setUser, setProduct } = useCustomHook();
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      const response = await api("/auth/logout");
      toast.success(response.data?.message || "Logout successful");
      localStorage.removeItem("access_token");
      navigate("/login");

      setUser(null);
      setProduct([]);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="navbar bg-[#F0F4F8] fixed top-0 z-20 shadow-md md:p-4 p-2 ">
      <div className="ps-4">
        <h1 className="text-lg font-bold">Ad Stream</h1>
      </div>
      <div className="flex grow justify-end px-2">
        {user ? (
          <div className="flex md:gap-3 gap-2 items-stretch ">
            <button
              onClick={handleLogOut}
              className="btn bg-[#F0F4F8] hover:bg-[#e3e4e6]  rounded-field border  border-red-400"
            >
              <ArrowLeftCircle />
            </button>
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src={`https://i.pravatar.cc/250?u=${user?._id}`}
                  />
                </div>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content    bg-[#F0F4F8] rounded-box z-1 mt-3 w-45 p-2 shadow"
              >
                <li>
                  <span>Name : {user?.name}</span>
                </li>
                <li>
                  <span>Email : {user?.email}</span>
                </li>
                <li>
                  <Link
                    className="hover:text-blue-600 cursor-pointer  md:font-semibold"
                    to={"/dashboard"}
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-blue-600 cursor-pointer  md:font-semibold"
                    to={"/dashboard/addProduct"}
                  >
                    AddProduct
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex md:gap-3 gap-2 items-center">
            <Link
              to={"/login"}
              className="btn bg-[#F0F4F8] hover:bg-[#e3e4e6] rounded-field border border-blue-400"
            >
              Login
            </Link>
            <Link className="hover:text-blue-600 cursor-pointer  " to={"/"}>
              Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
