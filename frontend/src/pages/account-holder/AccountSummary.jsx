import { useContext, useDebugValue } from "react";
import { UserAccountsContext } from "../../context/userAccountsContext";
import { CirclePlus, Landmark, LandmarkIcon } from "lucide-react";
import AccountCard from "../../components/accountholder/AccountCard";
import { AuthContext } from "../../context/authContext";
import Swal from "sweetalert2";
import { TransactionsContext } from "../../context/transactionsContext";
import moment from "moment";
import Logo from "../../components/Logo";

const AccountSummary = () => {
  const { accounts, dispatch } = useContext(UserAccountsContext);
  const { transactions } = useContext(TransactionsContext);
  const { user } = useContext(AuthContext);
  const addAccount = async function () {
    Swal.fire({
      title: "New Account",
      text: "Are you sure you want request for a new account?",
      icon: "warning",
      showConfirmButton: true,
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await fetch("/api/account/create", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${user?.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user: user?.id,
          }),
        });
        const json = await response.json();
        console.log(json);
        dispatch({ type: "SET_ACCOUNTS", payload: [...accounts, json.acc] });
        Swal.fire({
          title: "Success!",
          text: "Account succesfully added",
          icon: "success",
        });
      } else return;
    });
  };

  return (
    <div className="flex flex-col">
      <Logo />
      <p className="text-xl font-semibold">Accounts</p>
      <div className="p-5 flex items-center gap-10 border-b-2 border-gray-400 mb-2 h-1/2 flex-wrap">
        {accounts
          ?.sort((a, b) => a.status.localeCompare(b.status))
          .map((acc) => (
            <AccountCard key={acc._id} account={acc} />
          ))}
        <div
          className="border-dashed border-2 flex gap-5 p-10 hover:scale-102 cursor-pointer"
          onClick={addAccount}
        >
          <span className="">Add Account</span>
          <CirclePlus />
        </div>
      </div>
      <h1 className="my-5 text-red-500">Transaction History</h1>
      <div className="h-70 bg-gray-50 overflow-y-auto">
        <div className="w-full bg-gray-50">
          {transactions?.length > 0 ? (
            <table className="w-full h-full">
              <thead className="bg-blue-100">
                <tr>
                  <th className="text-start p-2">Date</th>
                  <th className="text-start p-2">Type</th>
                  <th className="text-start p-2">Description</th>
                  <th className="text-start p-2">Amount</th>
                  <th className="text-start p-2">Balance</th>
                </tr>
              </thead>
              <tbody>
                {transactions?.map((trans) => (
                  <tr key={trans._id} className="hover:bg-gray-200">
                    <td className="p-2">
                      {moment(trans.createdAt).format("YYYY-MM-DD HH:mm:ss")}
                    </td>
                    <td className="p-2">{trans.type}</td>
                    <td className="p-2">{trans.description}</td>
                    <td className="p-2">
                      {parseFloat(trans.amount?.$numberDecimal).toLocaleString(
                        "en-US",
                        {
                          style: "currency",
                          currency: "PHP",
                        }
                      )}
                    </td>
                    {accounts?.some(
                      (acc) => acc._id === trans.sourceAccount
                    ) ? (
                      <td className="p-2">
                        {parseFloat(
                          trans.balanceAfter[0]?.$numberDecimal
                        ).toLocaleString("en-US", {
                          style: "currency",
                          currency: "PHP",
                        })}
                      </td>
                    ) : (
                      <td className="p-2">
                        {parseFloat(
                          trans.balanceAfter[1]?.$numberDecimal
                        ).toLocaleString("en-US", {
                          style: "currency",
                          currency: "PHP",
                        })}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="w-full h-full flex items-center justify-center p-10">
              <p>No transactions yet...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountSummary;
