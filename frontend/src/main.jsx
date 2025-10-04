import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthContextProvider } from "./context/authContext.jsx";
import { UserContextProvider } from "./context/userContext.jsx";
import { UserAccountsProvider } from "./context/userAccountsContext.jsx";
import { TransactionsProvider } from "./context/transactionsContext.jsx";
import { BankAccountContextProvider } from "./context/bankAccountContext.jsx";
import { UsersContextProvider } from "./context/usersContext.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthContextProvider>
        <UserContextProvider>
          <UserAccountsProvider>
            <TransactionsProvider>
              <BankAccountContextProvider>
                <UsersContextProvider>
                  <Routes>
                    <Route path="/*" element={<App />} />
                  </Routes>
                </UsersContextProvider>
              </BankAccountContextProvider>
            </TransactionsProvider>
          </UserAccountsProvider>
        </UserContextProvider>
      </AuthContextProvider>
    </BrowserRouter>
  </StrictMode>
);
