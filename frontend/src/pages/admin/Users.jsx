import { useContext, useEffect, useState } from "react";
import Logo from "../../components/Logo";
import { UsersContext } from "../../context/usersContext";
import { AuthContext } from "../../context/authContext";
import { Search } from "lucide-react";

const Users = () => {
  const { users, dispatch } = useContext(UsersContext);
  const { user } = useContext(AuthContext);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const getAllUsers = async () => {
      const response = await fetch("/api/user/", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      dispatch({ type: "SET_USERS", payload: json });
      setFilteredUsers(json);
    };
    getAllUsers();
  }, [user]);

  const handleSearchQuery = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.length > 0) {
      const searchedUsers = users?.filter(
        (user) =>
          user.displayName.toLowerCase().includes(value.toLowerCase()) ||
          user.email.includes(value) ||
          user.role.includes(value)
      );
      setFilteredUsers(searchedUsers);
    } else {
      setFilteredUsers(users);
    }
  };

  return (
    <div className="p-5">
      <Logo />
      <p className="text-xl py-5 text-blue-400 font-semibold">Users</p>
      <div className="flex p-5 mb-5 items-center gap-2 border-2 border-gray-200">
        <p>Search</p>
        <input
          type="text"
          className="outline-none p-2 border-2 border-gray-300 rounded-md w-150"
          value={searchQuery}
          onChange={handleSearchQuery}
        />
        <Search />
      </div>
      <div className="flex gap-5">
        {filteredUsers
          ?.sort((a, b) => a.role.localeCompare(b.role))
          .map((user) => (
            <div
              key={user._id}
              className="text-md shadow-2xl shadow-gray-300 rounded-md overflow-hidden hover:scale-102 cursor-pointer"
            >
              <div
                className={`h-30 ${
                  user.role === "accountholder"
                    ? `bg-blue-300`
                    : user.role === "staff"
                    ? `bg-green-300`
                    : `bg-red-300  `
                }`}
              ></div>
              <div className="p-5 relative">
                <div className="rounded-full overflow-hidden h-25 w-25 bg-amber-100 absolute -top-1/2 right-1/2 translate-x-1/2">
                  <img
                    src={user.photoUrl}
                    width="20"
                    height="20"
                    loading="lazy"
                    className="object-contain object-center w-full h-full"
                  />
                </div>
                <p className="mt-5">{`Name: ${user.displayName}`}</p>
                <p>{`Role: ${user.role}`}</p>
                <p>{`ID: ${user._id}`}</p>
                <p>{`Email: ${user.email}`}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Users;
