import { useContext, useEffect, useState } from "react";
import { UserAccountsContext } from "../../context/userAccountsContext";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/authContext";
import { BankAccountContext } from "../../context/bankAccountContext";

const AccountLoginForm = () => {
  const { accounts } = useContext(UserAccountsContext);
  const [ID, setID] = useState("");
  const [pin, setPin] = useState("");
  const { user } = useContext(AuthContext);
  const { setAccountId } = useContext(BankAccountContext);
  const submitHandler = async (e) => {
    e.preventDefault();
    if (!ID || !pin) {
      Swal.fire({
        title: "Error!",
        text: "Invalid Input",
        icon: "error",
      });
      return;
    }
    const response = await fetch(
      `/api/account/accountholder/authenticate/${ID}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user?.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pinCode: pin }),
      }
    );
    const json = await response.json();
    if (!response.ok) {
      Swal.fire({
        title: "Error!",
        text: json.error,
        icon: "error",
      });
      return;
    }
    Swal.fire({
      title: "Success!",
      text: "Login Successfull",
      icon: "success",
    }).then(() => {
      setAccountId(ID);
      localStorage.setItem("bankAccountId", ID);
    });
    return;
  };
  return (
    <div className="flex-1/2 flex flex-col justify-center items-center">
      <form
        className="flex flex-col items-start gap-3 px-15 py-20 shadow-xl shadow-gray-300 rounded-md"
        onSubmit={submitHandler}
      >
        <h1 className="text-3xl font-semibold text-blue-500 self-start">
          Log in
        </h1>
        <select
          className="w-full border-1 border-gray-300 text-lg p-5 outline-0"
          value={ID}
          onChange={(e) => setID(e.target.value)}
        >
          <option value="">Select an active account</option>
          {accounts
            ?.filter((acc) => acc.status === "Active")
            .map((acc) => (
              <option value={acc._id} key={acc._id}>
                {acc._id}
              </option>
            ))}
        </select>
        <input
          type="password"
          placeholder="Enter your 4-digit PIN"
          className="w-full border-1 border-gray-300 text-lg p-5 outline-0"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          maxLength={4}
        />
        <button className="self-center text-xl bg-blue-400 text-white p-3 w-full rounded-md cursor-pointer">
          Log in
        </button>
      </form>
    </div>
  );
};

export default AccountLoginForm;
