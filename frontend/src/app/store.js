import { configureStore } from "@reduxjs/toolkit";
import machineReducer from "../features/machines/machineSlice";

export const store = configureStore({
  reducer: {
    machines: machineReducer
  }
});

export default store;
