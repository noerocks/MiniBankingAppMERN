import { createContext, useReducer } from "react";

export const UsersContext = createContext();

const usersReducer = (state, action) => {
  switch (action.type) {
    case "SET_USERS": {
      return { users: action.payload };
    }
    case "CLEAR_USERS": {
      return { users: null };
    }
    default:
      return state;
  }
};

export const UsersContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(usersReducer, {
    users: null,
  });
  return (
    <UsersContext.Provider value={{ ...state, dispatch }}>
      {children}
    </UsersContext.Provider>
  );
};
