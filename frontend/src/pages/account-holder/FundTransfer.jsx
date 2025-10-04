import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/authContext";
import { useParams } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import Logo from "../../components/Logo";
import img from "../../assets/fundtransfer2.jpg";
import { BankAccountContext } from "../../context/bankAccountContext";
import Swal from "sweetalert2";

const FundTransfer = () => {
  const [account, setAccount] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [filteredAccounts, setFilteredAccounts] = useState(null);
  const [destAcccount, setDestAccount] = useState("");
  const { currentUser } = useContext(UserContext);
  const { user } = useContext(AuthContext);
  const { accountId, setAccountId } = useContext(BankAccountContext);
  const [type, setType] = useState("deposit");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const getAccounts = async () => {
      let response = await fetch(`/api/account/accountholder/${accountId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user?.token}`,
          "Content-Type": "application/json",
        },
      });
      let json = await response.json();
      setAccount(json);
      response = await fetch(`/api/account/getAllAccounts`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user?.token}`,
          "Content-Type": "application/json",
        },
      });
      json = await response.json();
      setAccounts(
        json
          .filter((acc) => acc._id !== accountId && acc.status === "Active")
          .map((acc) => {
            return { _id: acc._id, displayName: acc.user.displayName };
          })
      );
    };
    getAccounts();
  }, [accountId, user, account]);

  const handleAccountHolderChange = (e) => {
    const value = e.target.value;
    setDestAccount(value);
    if (value.length > 0) {
      const filteredAccounts = accounts?.filter(
        (acc) =>
          acc.displayName.toLowerCase().includes(value.toLowerCase()) ||
          acc._id.toLowerCase().includes(value.toLowerCase())
      );
      if (filteredAccounts.length > 0) {
        setFilteredAccounts(filteredAccounts);
      } else {
        setFilteredAccounts(null);
      }
    } else {
      setFilteredAccounts(null);
    }
  };

  const promptOTP = async () => {
    const result = await Swal.fire({
      title: "OTP Verification",
      text: "A 6-digit One-Time Password has been sent to your email. Verify the code within 2 minutes before it expires.",
      icon: "info",
      input: "text",
      inputAttributes: {
        maxlength: 6,
        inputmode: "numeric",
        autocapitalize: "off",
        autocorrect: "off",
      },
      showCancelButton: true,
      confirmButtonText: "Submit",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      const response = await fetch("/api/auth/verifyEmailOTP", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: currentUser.email, otp: result.value }),
      });

      const json = await response.json();

      if (response.ok) {
        let destAccountId = null;
        if (type === "transfer") {
          destAccountId = destAcccount.split("-")[1].trim();
        }
        const response = await fetch(`/api/transaction/${type}`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${user.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sourceAccount: accountId,
            destinationAccount: destAccountId,
            amount: amount,
          }),
        });

        await response.json();
        setType("deposit");
        setAmount("");
        Swal.fire("Success", "Transaction completed successfully!", "success");
      } else {
        if (json.error === "incorrect") {
          Swal.fire({
            title: "Invalid OTP",
            text: "Incorrect Code. Please recheck your inbox.",
            icon: "error",
          }).then(() => {
            promptOTP();
          });
        } else {
          Swal.fire({
            title: "Error",
            text: "OTP expired. Request for another OTP.",
            icon: "error",
          });
        }
      }
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const confirm = await Swal.fire({
      title: "Confirm Transaction",
      text: "Are you sure you want complete transaction?",
      icon: "question",
      showConfirmButton: true,
      showCancelButton: true,
    });

    if (confirm.isConfirmed) {
      const response = await fetch("/api/auth/requestEmailVerificationCode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: currentUser.email }),
      });

      if (response.ok) {
        promptOTP();
      } else {
        Swal.fire("Error", "Failed to send OTP. Please try again.", "error");
      }
    }
  };

  const signOutBankAccount = () => {
    Swal.fire({
      title: "Sign out",
      text: "Are you sure you want to sign out account?",
      icon: "warning",
      showConfirmButton: true,
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("bankAccountId");
        setAccountId(null);
        return;
      } else {
        return;
      }
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <Logo />
        <p
          className="p-2 rounded-md text-red-500 border-2 border-red-500 bg-red-200 cursor-pointer mb-5 hover:scale-105"
          onClick={signOutBankAccount}
        >
          Sign out
        </p>
      </div>
      <div className="p-5 shadow-xl shadow-gray-200 rounded-xl relative z-1">
        <p className="font-semibold text-2xl mb-5">
          {account?.accountType} Account
        </p>
        <p>Account ID: {account?._id}</p>
        <p>
          Balance:{" "}
          {parseFloat(account?.balance?.$numberDecimal).toLocaleString(
            "en-US",
            {
              style: "currency",
              currency: "PHP",
            }
          )}
        </p>
        <p>Account Holder: {currentUser?.displayName}</p>
        <p>Account Type: {account?.accountType}</p>
      </div>
      <div className="flex justify-center gap-5">
        <form
          className="flex-1/2 p-10 flex flex-col gap-5"
          onSubmit={submitHandler}
        >
          <h1 className="font-semibold text-2xl text-blue-400">
            Transaction Form
          </h1>
          <div>
            <label>Transaction Type</label>
            <select
              className="border-2 border-gray-300 outline-0 p-2 rounded-lg block w-full"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="deposit">Deposit</option>
              <option value="transfer">Fund Transfer</option>
            </select>
          </div>
          <div className="w-full">
            <label>Source Account</label>
            <input
              type="text"
              value={accountId}
              readOnly={true}
              className="border-2 border-gray-300 outline-0 p-2 rounded-lg w-full text-gray-500"
            />
          </div>
          <div className="w-full relative">
            <label>Destination Account</label>
            <input
              type="text"
              value={type && type === "deposit" ? "N/A" : destAcccount}
              readOnly={type && type === "deposit" ? true : false}
              onChange={handleAccountHolderChange}
              className="border-2 border-gray-300 outline-0 p-2 rounded-lg w-full"
            />
            {filteredAccounts && (
              <ul className="absolute bg-white w-full shadow-lg p-2 shadow-gray-200">
                {filteredAccounts.map((acc) => (
                  <li
                    className="flex justify-between hover:bg-gray-200 cursor-pointer"
                    key={acc._id}
                    onClick={() => {
                      setDestAccount(`${acc.displayName} - ${acc._id}`);
                      setFilteredAccounts(null);
                    }}
                  >
                    <p>{acc.displayName}</p>
                    <p className="font-semibold text-blue-400">{acc._id}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="w-full">
            <label>Amount</label>
            <input
              type="number"
              className="border-2 border-gray-300 outline-0 p-2 rounded-lg w-full"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <button className="p-2 text-white bg-blue-400 rounded-lg cursor-pointer hover:scale-101">
            Confirm Transaction
          </button>
        </form>
        <div className="flex-1/2">
          <img src={img} className="object-bottom" />
        </div>
      </div>
    </div>
  );
};

export default FundTransfer;
