import { useContext, useDebugValue, useEffect, useState } from "react";
import { UserAccountsContext } from "../../context/userAccountsContext";
import AccountCard from "../../components/staff/AccountCard";
import { AuthContext } from "../../context/authContext";
import Logo from "../../components/Logo";
import Swal from "sweetalert2";
import { Newspaper, Search } from "lucide-react";
import { UsersContext } from "../../context/usersContext";

const Accounts = () => {
  const { accounts, dispatch: userAccountsDispacth } =
    useContext(UserAccountsContext);
  const { users, dispatch: usersDispatch } = useContext(UsersContext);
  const { user } = useContext(AuthContext);
  const [accountType, setAccountType] = useState("");
  const [filteredAccounts, setFilteredAccounts] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const getAllAccountsAndUsers = async () => {
      if (!user?.token) return;
      let response = await fetch("/api/account/getAllAccounts", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      });
      let json = await response.json();
      userAccountsDispacth({ type: "SET_ACCOUNTS", payload: json });
      response = await fetch("/api/user/", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      });
      json = await response.json();
      usersDispatch({ type: "SET_USERS", payload: json });
    };
    getAllAccountsAndUsers();
  }, [user]);

  useEffect(() => {
    switch (accountType) {
      case "Pending": {
        setFilteredAccounts(
          accounts?.filter((acc) => acc.status === "Pending")
        );
        break;
      }
      case "Inactive": {
        setFilteredAccounts(
          accounts?.filter((acc) => acc.status === "Inactive")
        );
        break;
      }
      case "Active": {
        setFilteredAccounts(accounts?.filter((acc) => acc.status === "Active"));
        break;
      }
      case "Blocked": {
        setFilteredAccounts(
          accounts?.filter((acc) => acc.status === "Blocked")
        );
        break;
      }
      default: {
        setFilteredAccounts(accounts);
      }
    }
  }, [accountType, accounts]);

  const update = async (id, status, alertMessage) => {
    Swal.fire({
      title: alertMessage,
      text: `Are you sure you want to ${alertMessage}?`,
      icon: "warning",
      showConfirmButton: true,
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        await fetch(`/api/account/updateAccount/${id}`, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${user?.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: status }),
        });
        setFilteredAccounts(filteredAccounts?.filter((acc) => acc._id !== id));
        const updatedAccounts = accounts?.map((acc) =>
          acc._id === id ? { ...acc, status: status } : acc
        );
        dispatch({ type: "SET_ACCOUNTS", payload: updatedAccounts });
      } else return;
    });
  };

  const reject = async (id, alertMessage) => {
    Swal.fire({
      title: alertMessage,
      text: `Are you sure you want to ${alertMessage}?`,
      icon: "warning",
      showConfirmButton: true,
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        await fetch(`/api/account/deleteAccount/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${user?.token}`,
            "Content-Type": "application/json",
          },
        });
        const updatedAccounts = accounts?.filter((acc) => acc._id !== id);
        setFilteredAccounts(updatedAccounts);
        dispatch({ type: "SET_ACCOUNTS", payload: updatedAccounts });
      } else return;
    });
  };

  const handleSearchQuery = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.length > 0) {
      const searchedAccounts = filteredAccounts?.filter(
        (acc) =>
          acc.user.displayName.toLowerCase().includes(value.toLowerCase()) ||
          acc._id.includes(value)
      );
      setFilteredAccounts(searchedAccounts);
    } else {
      setFilteredAccounts(accounts);
    }
  };

  const createAccount = async () => {
    const userOptions = users
      ?.filter((user) => user.role === "accountholder")
      .map(
        (user) =>
          `<option value="${user._id}">${user.displayName} - ${user.email}</option>`
      )
      .join("");

    const { value: formValues } = await Swal.fire({
      title: "Create Account",
      html:
        `<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 10px;">` +
        `<label style="font-weight: bold; font-size: 14px; text-align: start;">Account Holder</label>` +
        `<select id="swal-input1" class="swal2-input" style="height: 40px; font-size: 16px; padding: 5px 10px; border-radius: 6px; border: 1px solid #ccc; background-color: #fff; appearance: none;">${userOptions}</select>` +
        `<label style="font-weight: bold; font-size: 14px; text-align: start;">Type</label>` +
        `<select id="swal-input2" class="swal2-input" style="height: 40px; font-size: 16px; padding: 5px 10px; border-radius: 6px; border: 1px solid #ccc; background-color: #fff; appearance: none;">` +
        `<option value="savings">Savings</option>` +
        `</select>` +
        `<label style="font-weight: bold; font-size: 14px; text-align: start;">Status</label>` +
        `<select id="swal-input3" class="swal2-input" style="height: 40px; font-size: 16px; padding: 5px 10px; border-radius: 6px; border: 1px solid #ccc; background-color: #fff; appearance: none;">` +
        `<option value="Inactive">Inactive</option>` +
        `<option value="Active">Active</option>` +
        `<option value="Pending">Pending</option>` +
        `</select>` +
        `</div>`,
      icon: "info",
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Submit",
      preConfirm: () => {
        const accountId = document.getElementById("swal-input1").value;
        const type = document.getElementById("swal-input2").value;
        const status = document.getElementById("swal-input3").value;

        if (!accountId || !type || !status) {
          Swal.showValidationMessage("All fields are required");
          return;
        }

        return { accountId, type, status };
      },
    });

    if (formValues) {
      const response = await fetch("/api/account/create", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user?.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: formValues.accountId,
          status: formValues.status,
        }),
      });
      const json = await response.json();
      console.log(json);
      userAccountsDispacth({
        type: "SET_ACCOUNTS",
        payload: [...accounts, json.acc],
      });
      Swal.fire({
        title: "Success!",
        text: "Account succesfully added",
        icon: "success",
      });
    }
  };

  return (
    <div className="p-5">
      <Logo />
      <p className="text-xl py-5 text-blue-400 font-semibold">Bank Accounts</p>
      <div className="flex mb-5 gap-5 p-2 outline-none border-2 border-gray-300 rounded-md">
        <h1
          className="p-3 cursor-pointer hover:border-b-2 hover:border-green-400 hover:pb-2"
          onClick={() => setAccountType("")}
        >
          All Accounts
        </h1>
        <h1
          className="p-3 cursor-pointer hover:border-b-2 hover:border-green-400 hover:pb-2"
          onClick={() => setAccountType("Active")}
        >
          Active
        </h1>
        <h1
          className="p-3 cursor-pointer hover:border-b-2 hover:border-green-400 hover:pb-2"
          onClick={() => setAccountType("Inactive")}
        >
          Inactive
        </h1>
        <h1
          className="p-3 cursor-pointer hover:border-b-2 hover:border-green-400 hover:pb-2"
          onClick={() => setAccountType("Pending")}
        >
          Pending
        </h1>
        <h1
          className="p-3 cursor-pointer hover:border-b-2 hover:border-green-400 hover:pb-2"
          onClick={() => setAccountType("Blocked")}
        >
          Blocked
        </h1>
        <div className="flex items-center gap-2 flex-1">
          <input
            type="text"
            className="border-2 border-gray-300 p-2 rounded-md outline-none flex-1"
            value={searchQuery}
            onChange={handleSearchQuery}
          />
          <Search />
        </div>
        <button
          className="p-2 text-md text-white hover:scale-102 rounded-md bg-green-500 cursor-pointer"
          onClick={createAccount}
        >
          Create Account
        </button>
      </div>
      <div className="flex gap-5 flex-wrap">
        {filteredAccounts?.length !== 0 ? (
          filteredAccounts
            ?.sort((a, b) => a.status.localeCompare(b.status))
            .map((acc) => (
              <div key={acc._id}>
                <AccountCard account={acc} />
                {acc.status === "Pending" ? (
                  <div className="flex gap-2 mt-2">
                    <button
                      className="p-2 bg-green-400 text-white cursor-pointer hover:scale-105"
                      onClick={() => {
                        update(acc._id, "Inactive", "Accept account");
                      }}
                    >
                      Accept
                    </button>
                    <button
                      className="p-2 bg-red-400 text-white cursor-pointer hover:scale-105"
                      onClick={() => {
                        reject(acc._id, "Reject account");
                      }}
                    >
                      Reject
                    </button>
                  </div>
                ) : acc.status === "Active" ? (
                  <div className="flex gap-2 mt-2">
                    <button
                      className="p-2 text-white cursor-pointer hover:scale-105 bg-orange-400"
                      onClick={() => {
                        update(acc._id, "Blocked", "Block account");
                      }}
                    >
                      Block
                    </button>
                    <button
                      className="p-2 text-white cursor-pointer hover:scale-105 bg-red-400"
                      onClick={() => {
                        reject(acc._id, "Delete account");
                      }}
                    >
                      Delete
                    </button>
                  </div>
                ) : acc.status === "Blocked" ? (
                  <div className="flex gap-2 mt-2">
                    <button
                      className="p-2 text-white cursor-pointer hover:scale-105 bg-green-400"
                      onClick={() => {
                        update(acc._id, "Active", "Activate account");
                      }}
                    >
                      Unblock
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2 mt-2">
                    <button
                      className="p-2 text-white cursor-pointer hover:scale-105 bg-red-400"
                      onClick={() => {
                        reject(acc._id, "Delete account");
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))
        ) : (
          <div className="w-full h-full flex items-enter justify-center">
            <div className="p-30 flex flex-col items-center">
              <Newspaper size={100} color="gray" />
              <p className="text-gray-500 text-3xl font-semibold">
                No Accounts
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Accounts;
