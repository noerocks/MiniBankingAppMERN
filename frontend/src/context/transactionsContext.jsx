import { createContext, useReducer } from "react";

export const TransactionsContext = createContext();

const transactionsReducer = (state, action) => {
  switch (action.type) {
    case "SET_TRANSACTIONS":
      return { transactions: action.payload };
    case "CLEAR_TRANSACTIONS":
      return { transactions: null };
    default:
      return state;
  }
};

export const TransactionsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(transactionsReducer, {
    transactions: null,
  });
  return (
    <TransactionsContext.Provider value={{ ...state, dispatch }}>
      {children}
    </TransactionsContext.Provider>
  );
};
