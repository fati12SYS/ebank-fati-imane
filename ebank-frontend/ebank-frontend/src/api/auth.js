// src/api/auth.js
import api from "./axios";

export const login = (email, password) => {
  return api.post("/auth/login", {
    username: email,
    password: password,
  });
};
