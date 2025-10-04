import { Landmark, ChevronDown, Search } from "lucide-react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="flex justify-center gap-5 p-10">
      <div className="flex items-center gap-3">
        <Landmark color="#dcb91c" size={50} />
        <p className="text-3xl font-bold">BankSecure</p>
      </div>
      <div className="flex items-center gap-5">
        <p>Personal Banking</p>
        <ChevronDown />
      </div>
      <div className="flex items-center gap-5">
        <p>Wealth Management</p>
        <ChevronDown />
      </div>
      <div className="flex items-center gap-5">
        <p>SME Banking</p>
        <ChevronDown />
      </div>
      <div className="flex items-center gap-5">
        <p>Insitutional Banking</p>
        <ChevronDown />
      </div>
      <div className="flex items-center gap-5">
        <p>About Online Banking</p>
        <ChevronDown />
      </div>
      <div className="flex items-center gap-5">
        <Search />
        <Link
          to={"/login"}
          className="py-3 px-6 bg-red-700 hover:shadow-xl hover:shadow-gray-300 rounded-md text-white cursor-pointer"
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
