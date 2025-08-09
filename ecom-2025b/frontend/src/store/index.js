import { configureStore } from "@reduxjs/toolkit";
import products from "./productsSlice";
import cart from "./cartSlice";
import orders from "./ordersSlice";

const persisted = JSON.parse(sessionStorage.getItem("appState") || "{}");
export const store = configureStore({ reducer: { products, cart, orders } });
store.subscribe(() => {
  sessionStorage.setItem("appState", JSON.stringify(store.getState()));
});

