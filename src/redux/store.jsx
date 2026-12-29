import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import modulesReducer from "./modulesSlice";
import accessReducer from "./accessSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  modules: modulesReducer,
  access: accessReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export default store;
