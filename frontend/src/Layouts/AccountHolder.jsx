import { useEffect, useContext } from "react";
import AccountHolderSidebar from "../components/accountholder/Sidebar";
import { AuthContext } from "../context/authContext";
import { UserAccountsContext } from "../context/userAccountsContext";
import { TransactionsContext } from "../context/transactionsContext";

const AccountHolderLayout = ({ children }) => {
  const { user } = useContext(AuthContext);
  const { dispatch: dispatchUserAccounts } = useContext(UserAccountsContext);
  const { dispatch: dispatchTransactions } = useContext(TransactionsContext);

  useEffect(() => {
    const initializeAccountHolder = async () => {
      let response = await fetch("/api/account/accountholder/", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      });
      let json = await response.json();
      dispatchUserAccounts({ type: "SET_ACCOUNTS", payload: json });
      const accountIDs = json
        .reduce((IDs, acc) => {
          IDs.push(acc._id);
          return IDs;
        }, [])
        .join(",");
      response = await fetch(`/api/transaction/${accountIDs}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      });
      json = await response.json();
      dispatchTransactions({ type: "SET_TRANSACTIONS", payload: json });
    };
    initializeAccountHolder();
  }, []);

  return (
    <div className="flex">
      <AccountHolderSidebar />
      <main className="flex-5 p-10 h-screen">{children}</main>
    </div>
  );
};

export default AccountHolderLayout;
