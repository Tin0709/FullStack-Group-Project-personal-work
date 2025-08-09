import { createSlice, nanoid, createSelector } from "@reduxjs/toolkit";

// some seed orders across hubs
const seeded = [
  { id:nanoid(), customer:"alice", hub:"hcm", status:"active", items:[{id:"p1", qty:1}], total:12.5 },
  { id:nanoid(), customer:"bob",   hub:"dn",  status:"active", items:[{id:"p3", qty:2}], total:58   },
  { id:nanoid(), customer:"kim",   hub:"hn",  status:"delivered", items:[{id:"p6", qty:1}], total:25 },
];

const slice = createSlice({
  name: "orders",
  initialState: { items: seeded },
  reducers: {
    createOrder: {
      reducer(s, {payload}) { s.items.push(payload); },
      prepare({ customer, items, total, hub }) {
        return { payload: { id: nanoid(), customer, items, total, hub, status:"active" } };
      }
    },
    updateOrderStatus(s, {payload:{id, status}}){
      const o = s.items.find(x=>x.id===id);
      if (o) o.status = status; // "delivered" | "canceled"
    }
  }
});

export const { createOrder, updateOrderStatus } = slice.actions;
export default slice.reducer;

// selectors
export const selectOrders = s => s.orders.items;
export const selectActiveByHub = (hubId) => createSelector(
  [selectOrders],
  items => items.filter(o => o.hub === hubId && o.status === "active")
);
