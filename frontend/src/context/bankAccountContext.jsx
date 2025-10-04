import { createContext, useEffect, useState } from "react";

export const BankAccountContext = createContext();

export const BankAccountContextProvider = ({ children }) => {
  const [accountId, setAccountId] = useState(null);
  useEffect(() => {
    const accountId = localStorage.getItem("bankAccountId");
    if (accountId) {
      setAccountId(accountId);
    }
  });
  return (
    <BankAccountContext.Provider value={{ accountId, setAccountId }}>
      {children}
    </BankAccountContext.Provider>
  );
};
