"use client";

import { Provider } from "react-redux";
import { store, persistor } from "./stores";
import { PersistGate } from "redux-persist/integration/react";

export const Providers = ({ children }) => {
  return (
    <Provider store={store}>
      <PersistGate loading={"spinner"} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
};
