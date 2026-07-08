import axios from "axios";

const baseURL = "/api/v1";

export const api = axios.create({
  baseURL,
});
