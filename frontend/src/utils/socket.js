// utils/socket.js
import { io } from "socket.io-client";

const socket = io("http://localhost:17216", {
  withCredentials: true
});
export default socket;