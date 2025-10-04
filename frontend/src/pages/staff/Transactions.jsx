import { useContext, useEffect, useState } from "react";
import Logo from "../../components/Logo";
import { AuthContext } from "../../context/authContext";
import { TransactionsContext } from "../../context/transactionsContext";
import moment from "moment";
import { UserAccountsContext } from "../../context/userAccountsContext";

const Transactions = () => {
  const { transactions, dispatch: transactionsDispatch } =
    useContext(TransactionsContext);
  const [filteredTransactions, setFilteredTransactions] = useState(null);
  const { user } = useContext(AuthContext);
  const { accounts, dispatch: accountsDispatch } =
    useContext(UserAccountsContext);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedType, setSelectedType] = useState("");

  useEffect(() => {
    const getAllTransactionsAndAccounts = async () => {
      let response = await fetch("/api/transaction/", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user?.token}`,
          "Content-Type": "application/json",
        },
      });
      let json = await response.json();
      transactionsDispatch({ type: "SET_TRANSACTIONS", payload: json });
      setFilteredTransactions(json);
      response = await fetch("/api/account/getAllAccounts", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      });
      json = await response.json();
      accountsDispatch({ type: "SET_ACCOUNTS", payload: json });
    };
    getAllTransactionsAndAccounts();
  }, []);

  const handleSelectedUser = (e) => {
    const value = e.target.value;
    setSelectedUser(value);
    if (value.length > 0) {
      const searchedTransactions = transactions?.filter(
        (transaction) =>
          transaction.sourceAccount === value ||
          transaction.destinationAccount === value
      );
      setFilteredTransactions(searchedTransactions);
    } else {
      setFilteredTransactions(transactions);
    }
  };

  const handleSelectedType = (e) => {
    const value = e.target.value;
    setSelectedType(value);
    if (value.length > 0) {
      const searchedTransactions = transactions?.filter(
        (transaction) => transaction.type === value
      );
      setFilteredTransactions(searchedTransactions);
    } else {
      setFilteredTransactions(transactions);
    }
  };

  return (
    <div className="p-5">
      <Logo />
      <p className="text-xl py-5 text-blue-400 font-semibold">Transactions</p>
      <div className="p-2 border-2 border-gray-300 mb-5 relative">
        <p className="absolute bottom-16 left-2 bg-white p-1">Filter</p>
        <div className="flex p-2 gap-2">
          <select
            value={selectedUser}
            onChange={handleSelectedUser}
            className="p-2 outline-none border-2 border-gray-300 rounded-md"
          >
            <option value="">Search by Account ID</option>
            {accounts
              ?.sort((a, b) =>
                a.user.displayName.localeCompare(b.user.displayName)
              )
              .map((acc) => (
                <option
                  key={acc._id}
                  value={acc._id}
                >{`${acc.user.displayName} - ${acc._id}`}</option>
              ))}
          </select>
          <select
            className="p-2 outline-none border-2 border-gray-300 rounded-md"
            value={selectedType}
            onChange={handleSelectedType}
          >
            <option value="">Select Type</option>
            <option value="payment">Payment</option>
            <option value="deposit">Deposit</option>
            <option value="transfer">Fund Transfer</option>
          </select>
        </div>
      </div>
      <div className="h-120 bg-gray-50 overflow-y-auto">
        {filteredTransactions?.length > 0 ? (
          <table className="w-full text-sm">
            <thead className="bg-blue-100">
              <tr>
                <th className="text-start p-2">Date</th>
                <th className="text-start p-2">Type</th>
                <th className="text-start p-2">Description</th>
                <th className="text-start p-2">Amount</th>
                <th className="text-start p-2">Source Account</th>
                <th className="text-start p-2">Destination Account</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions?.map((trans) => (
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
                  <td className="p-2">{trans.sourceAccount}</td>
                  <td className="p-2">{trans.destinationAccount || "N/A"}</td>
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
  );
};

export default Transactions;
