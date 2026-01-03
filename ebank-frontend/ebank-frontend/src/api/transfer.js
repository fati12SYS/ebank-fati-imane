import api from "./axios";

export const makeTransfer = (data) =>
  api.post("/accounts/transfer", data);
