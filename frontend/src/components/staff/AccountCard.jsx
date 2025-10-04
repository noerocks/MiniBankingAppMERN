const AccountCard = ({ account }) => {
  return (
    <div
      className={`p-5 border-l-4 ${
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
      <p>Account Holder: {account.user.displayName}</p>
      <p>Type: {account.accountType}</p>
      <p>
        Balance:{" "}
        {parseFloat(account.balance?.$numberDecimal).toLocaleString("en-US", {
          style: "currency",
          currency: "PHP",
        })}
      </p>
      <p>Status: {account.status}</p>
    </div>
  );
};
export default AccountCard;
