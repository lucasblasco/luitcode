import React from "react";
import { Provider } from "react-redux";

import { store } from "./store/store";
import { AppRouter } from "./routers/AppRouter";
import { Style } from "./components/styles/Style";

export const AccountingApp = () => {
  return (
    <Provider store={store}>
      <Style>
        <AppRouter />
      </Style>
    </Provider>
  );
};
