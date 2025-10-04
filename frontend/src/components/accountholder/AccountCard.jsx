import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/authContext";
import { UserAccountsContext } from "../../context/userAccountsContext";
import { BadgeCheck } from "lucide-react";

const AccountCard = ({ account }) => {
  const { currentUser } = useContext(UserContext);
  const { accounts, dispatch } = useContext(UserAccountsContext);
  const { user } = useContext(AuthContext);

  const promptOTP = async (id, pinCode) => {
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
        await fetch(`/api/account/updateAccount/${id}`, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${user?.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ pinCode: pinCode, status: "Active" }),
        });
        const updatedAccounts = accounts?.map((acc) =>
          acc._id === id ? { ...acc, status: "Active" } : acc
        );
        dispatch({ type: "SET_ACCOUNTS", payload: updatedAccounts });
        Swal.fire({
          title: "Success!",
          text: "Account is now activated!",
          icon: "success",
        });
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

  const activate = async (id) => {
    Swal.fire({
      title: "Enter Your PIN",
      text: "For your security, please enter your 4-digit PIN code.",
      icon: "info",
      input: "password",
      inputAttributes: {
        maxlength: 4,
        inputmode: "numeric",
        autocapitalize: "off",
        autocorrect: "off",
        placeholder: "••••",
      },
      showCancelButton: true,
      confirmButtonText: "Submit",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await fetch("/api/auth/requestEmailVerificationCode", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: currentUser.email }),
        });
        if (response.ok) {
          promptOTP(id, result.value);
        } else {
          Swal.fire("Error", "Failed to send OTP. Please try again.", "error");
        }
      } else return;
    });
  };

  return (
    <div
      className={`p-5 border-l-10 flex flex-col gap-5 hover:scale-102 cursor-pointer select-none ${
        account.status === "Pending"
          ? "bg-yellow-100 border-yellow-400 self-stretch"
          : account.status === "Inactive"
          ? "bg-blue-100 border-blue-400"
          : account.status === "Blocked"
          ? "bg-red-100 border-red-400 self-stretch"
          : "bg-green-100 border-green-400"
      }`}
    >
      <p>Account ID: {account._id}</p>
      <p className="text-4xl font-semibold">
        {parseFloat(account.balance?.$numberDecimal).toLocaleString("en-US", {
          style: "currency",
          currency: "PHP",
        })}
      </p>
      <p>Account Holder: {currentUser?.displayName}</p>
      <p>Account Type: {account.accountType}</p>
      <div className="flex justify-between">
        <p>Status: {account.status}</p>
        {account.status === "Inactive" ? (
          <button
            className="p-2 rounded-sm bg-blue-500 text-white cursor-pointer hover:scale-102"
            onClick={() => {
              activate(account._id);
            }}
          >
            Activate
          </button>
        ) : account.status === "Active" ? (
          <div className="flex gap-2 bg-green-500 text-white p-2 rounded-sm">
            <p>Verified</p>
            <BadgeCheck />
          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default AccountCard;
