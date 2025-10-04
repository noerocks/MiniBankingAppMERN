import { useContext } from "react";
import { useLogout } from "../../hooks/useLogout";
import { UserContext } from "../../context/userContext";
import { Link } from "react-router-dom";
import {
  ArrowLeftRight,
  CircleUser,
  LogOut,
  ShieldUser,
  SquareUser,
} from "lucide-react";

const StaffSidebar = () => {
  const { currentUser } = useContext(UserContext);
  const { logout } = useLogout();
  return (
    <div className="flex-1 flex flex-col gap-5  border-r-2 border-gray-200 p-5">
      <div className="flex flex-col items-center gap-2">
        <div className="rounded-full overflow-hidden">
          {currentUser?.photoUrl ? (
            <img src={currentUser.photoUrl} />
          ) : (
            <CircleUser size={100} strokeWidth={1.5} />
          )}
        </div>
        <p className="bg-green-100 border-2 p-2 rounded-md border-green-500 text-green-700">
          {currentUser?.email}
        </p>
        <p>Staff</p>
      </div>
      <Link
        to={"/staff/accounts"}
        className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-100 hover:text-green-500"
      >
        <SquareUser />
        <p>Accounts</p>
      </Link>
      <Link
        to={"/staff/transactions"}
        className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-100 hover:text-green-500"
      >
        <ArrowLeftRight />
        <p>Transactions</p>
      </Link>
      <div className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-100 hover:text-green-500">
        <ShieldUser />
        <p>Profile & Security Settings</p>
      </div>
      <div
        className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-200 hover:text-red-500"
        onClick={logout}
      >
        <LogOut />
        <p>Log out</p>
      </div>
    </div>
  );
};

export default StaffSidebar;
