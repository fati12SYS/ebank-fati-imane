import api from "./axios";

export const getMyAccounts = () =>
  api.get("/accounts/my");

export const createAccount = (account) =>
  api.post("/accounts", account);