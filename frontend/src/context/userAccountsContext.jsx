import { createContext, useReducer } from "react";

export const UserAccountsContext = createContext();

const userAccountsReducer = (state, action) => {
  switch (action.type) {
    case "SET_ACCOUNTS":
      return { accounts: action.payload };
    case "CLEAR_USERACCOUNTS":
      return { accounts: null };
    default:
      return state;
  }
};

export const UserAccountsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userAccountsReducer, {
    accounts: null,
  });
  return (
    <UserAccountsContext.Provider value={{ ...state, dispatch }}>
      {children}
    </UserAccountsContext.Provider>
  );
};
