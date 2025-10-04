import Swal from "sweetalert2";
import Logo from "../../components/Logo";
import { useContext, useEffect, useState } from "react";
import { BankAccountContext } from "../../context/bankAccountContext";
import { UserContext } from "../../context/UserContext";
import { AuthContext } from "../../context/authContext";
import cebeco from "../../assets/cebeco3.jpg";
import mcwd from "../../assets/mcwd.png";
import pldt from "../../assets/PLDT.jpg";
import img from "../../assets/billpayment2.jpg";

const BillPayment = () => {
  const { accountId, setAccountId } = useContext(BankAccountContext);
  const { currentUser } = useContext(UserContext);
  const { user } = useContext(AuthContext);
  const [account, setAccount] = useState(null);
  const [bill1, setBill1] = useState("");
  const [bill2, setBill2] = useState("");
  const [bill3, setBill3] = useState("");
  const [bill, setBill] = useState(null);

  useEffect(() => {
    const getAccount = async () => {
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
    };
    getAccount();
  }, [accountId, user, account]);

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
        let description;
        let amount;
        switch (bill) {
          case 1: {
            description = `An amount of ${bill1} has been deducted from your account for CEBECO III`;
            amount = bill1;
            break;
          }
          case 2: {
            description = `An amount of ${bill2} has been deducted from your account for MCWD`;
            amount = bill2;
            break;
          }
          case 3: {
            description = `An amount of ${bill3} has been deducted from your account for PLDT`;
            amount = bill3;
            break;
          }
        }
        const response = await fetch(`/api/transaction/payment`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${user.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sourceAccount: accountId,
            amount: amount,
            description: description,
          }),
        });
        await response.json();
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const confirm = await Swal.fire({
      title: "Confirm Transaction",
      text: "Are you sure you want complete transaction?",
      icon: "question",
      showConfirmButton: true,
      showCancelButton: true,
    });
    if (confirm.isConfirmed) {
      [setBill1, setBill2, setBill3].forEach((x) => x(""));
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
      <div className="flex">
        <div className="flex-1/2 p-5">
          <p className="text-xl font-semibold text-blue-400">Pay Your Bills</p>
          <div className="flex gap-5 p-5 items-center hover:bg-gray-50">
            <div className="w-25 h-25">
              <img src={cebeco} className="object-contain object-center" />
            </div>
            <p className="w-30 font-semibold">CEBECO III</p>
            <form className="flex items-center gap-2" onSubmit={handleSubmit}>
              <label>Amount</label>
              <input
                type="number"
                className="p-2 outline-none border-gray-400 rounded-md border-2"
                value={bill1}
                onChange={(e) => setBill1(e.target.value)}
              />
              <button
                className="py-2 px-5 text-white bg-blue-400 rounded-md cursor-pointer hover:scale-102"
                onClick={() => setBill(1)}
              >
                Pay
              </button>
            </form>
          </div>
          <div className="flex gap-5 p-5 items-center hover:bg-gray-50">
            <div className="w-25 h-25">
              <img src={mcwd} className="object-contain object-center" />
            </div>
            <p className="w-30 font-semibold">MCWD</p>
            <form className="flex items-center gap-2" onSubmit={handleSubmit}>
              <label>Amount</label>
              <input
                type="number"
                className="p-2 outline-none border-gray-400 rounded-md border-2"
                value={bill2}
                onChange={(e) => setBill2(e.target.value)}
              />
              <button
                className="py-2 px-5 text-white bg-blue-400 rounded-md cursor-pointer hover:scale-102"
                onClick={() => setBill(2)}
              >
                Pay
              </button>
            </form>
          </div>
          <div className="flex gap-5 p-5 items-center hover:bg-gray-50">
            <div className="w-25 h-25">
              <img src={pldt} className="object-contain object-center" />
            </div>
            <p className="w-30 font-semibold">PLDT</p>
            <form className="flex items-center gap-2" onSubmit={handleSubmit}>
              <label>Amount</label>
              <input
                type="number"
                className="p-2 outline-none border-gray-400 rounded-md border-2"
                value={bill3}
                onChange={(e) => setBill3(e.target.value)}
              />
              <button
                className="py-2 px-5 text-white bg-blue-400 rounded-md cursor-pointer hover:scale-102"
                onClick={() => setBill(3)}
              >
                Pay
              </button>
            </form>
          </div>
        </div>
        <div className="flex-1/2">
          <img src={img} className="object-contain object-center" />
        </div>
      </div>
    </div>
  );
};

export default BillPayment;
