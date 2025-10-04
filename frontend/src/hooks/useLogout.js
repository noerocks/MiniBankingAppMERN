import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { UserContext } from "../context/userContext";
import Swal from "sweetalert2";
import { BankAccountContext } from "../context/bankAccountContext";
import { TransactionsContext } from "../context/transactionsContext";
import { UserAccountsContext } from "../context/userAccountsContext";
import { UsersContext } from "../context/usersContext";

export const useLogout = () => {
  const { dispatch: authDispatch } = useContext(AuthContext);
  const { dispatch: transactionsDispatch } = useContext(TransactionsContext);
  const { dispatch: userAccountsDispatch } = useContext(UserAccountsContext);
  const { dispatch: usersDispatch } = useContext(UsersContext);
  const { setAccountId } = useContext(BankAccountContext);
  const { setCurrentUser } = useContext(UserContext);
  const logout = () => {
    Swal.fire({
      title: "Log out",
      text: "Are you sure you want to log out?",
      icon: "warning",
      showConfirmButton: true,
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        authDispatch({ type: "LOGOUT" });
        transactionsDispatch({ type: "CLEAR_TRANSACTIONS" });
        userAccountsDispatch({ type: "CLEAR_USERACCOUNTS" });
        usersDispatch({ type: "CLEAR_USERS" });
        setCurrentUser(null);
        setAccountId(null);
        localStorage.removeItem("token");
        localStorage.removeItem("bankAccountId");
      }
    });
  };
  return { logout };
};
