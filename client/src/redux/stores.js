import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import counterReducer from "./features/counterSlice";
import authReducer from "./features/authSlice";
import cartReducer from "./features/cartSlice";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["counter", "auth", "cart"],
};

const rootReducer = combineReducers({
  counter: counterReducer,
  auth: authReducer,
  cart: cartReducer,
});

const persistReducers = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistReducers,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);
