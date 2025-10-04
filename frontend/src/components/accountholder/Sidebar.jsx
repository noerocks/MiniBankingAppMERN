import { useContext } from "react";
import { useLogout } from "../../hooks/useLogout";
import { UserContext } from "../../context/userContext";
import {
  CircleUser,
  HandCoins,
  LayoutDashboard,
  LogOut,
  ReceiptText,
  Send,
  ShieldUser,
} from "lucide-react";
import { Link } from "react-router-dom";

const AccountHolderSidebar = () => {
  const { currentUser } = useContext(UserContext);
  const { logout } = useLogout();
  return (
    <div className="flex-1 flex flex-col gap-5 border-r-2 border-gray-200 p-10">
      <div className="flex flex-col items-center gap-2">
        <div className="rounded-full overflow-hidden">
          {currentUser?.photoUrl ? (
            <img src={currentUser.photoUrl} />
          ) : (
            <CircleUser size={100} strokeWidth={1.5} />
          )}
        </div>
        <p className="bg-green-100 border-2 px-10 py-2 rounded-md border-green-500 text-green-700">
          {currentUser?.email}
        </p>
        <p>Account Holder</p>
      </div>
      <Link
        to={"/accountholder/accountsummary"}
        className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-100 hover:text-green-500"
      >
        <HandCoins />
        <p>Account Summary</p>
      </Link>
      <Link
        to={"/accountholder/fundtransfer/authenticate"}
        className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-100 hover:text-green-500"
      >
        <Send />
        <p>Fund Transfer & Deposit</p>
      </Link>
      <Link
        to={"/accountholder/billpayment/authenticate"}
        className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-100 hover:text-green-500"
      >
        <ReceiptText />
        <p>Pay Bills</p>
      </Link>
      <Link
        to={"/accountholder/profile"}
        className="flex gap-2 items-center cursor-pointer p-5 hover:bg-gray-100 hover:text-green-500"
      >
        <ShieldUser />
        <p>Profile & Security Settings</p>
      </Link>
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

export default AccountHolderSidebar;
