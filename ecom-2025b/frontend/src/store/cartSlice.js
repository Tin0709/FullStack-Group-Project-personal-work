import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "cart",
  initialState: { items: [] }, // [{id, qty}]
  reducers: {
    addToCart: (s, {payload:id}) => {
      const it = s.items.find(x=>x.id===id);
      it ? it.qty++ : s.items.push({ id, qty:1 });
    },
    removeFromCart: (s, {payload:id}) => {
      s.items = s.items.filter(x=>x.id!==id);
    },
    setQty: (s, {payload:{id, qty}}) => {
      const it = s.items.find(x=>x.id===id);
      if (it) it.qty = Math.max(1, qty|0);
    },
    clearCart: (s)=>{ s.items = []; },
  }
});
export const { addToCart, removeFromCart, setQty, clearCart } = slice.actions;
export default slice.reducer;
