"use client";

import type { ReactNode } from "react";
import { Provider } from "react-redux";
import store from "@/rit/store";
import ThemeInitializer from "./ThemeInitializer";

interface ClientProviderProps {
  children: ReactNode;
}

const ClientProvider = ({ children }: ClientProviderProps) => {
  return (
    <Provider store={store} >
      <ThemeInitializer />
      {children}
    </Provider>
  );
};

export default ClientProvider;