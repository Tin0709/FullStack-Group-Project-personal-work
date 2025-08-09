import { createSlice, createSelector, nanoid } from "@reduxjs/toolkit";

const initial = [
  { id:"p1", vendor:"vendorA", name:"Aesthetic Ceramic Mug", price:12.5, image:"", description:"Minimal matte mug for coffee lovers." },
  { id:"p2", vendor:"vendorA", name:"Wireless Desk Charger", price:19.99, image:"", description:"Qi-compatible fast charging pad." },
  { id:"p3", vendor:"vendorB", name:"Ergonomic Mouse Pro", price:29, image:"", description:"Comfort grip with silent clicks." },
  { id:"p4", vendor:"vendorB", name:"Compact Mechanical KB", price:69, image:"", description:"Hot-swap, low-profile switches." },
  { id:"p5", vendor:"vendorC", name:"USB-C Hub 7-in-1", price:39.5, image:"", description:"HDMI, PD, SD/TF, USB 3.0." },
  { id:"p6", vendor:"vendorC", name:"Noise-Isolating Earbuds", price:25, image:"", description:"Great sound, comfy fit." },
];

const slice = createSlice({
  name: "products",
  initialState: { items: initial },
  reducers: {
    addProduct: {
      reducer(state, { payload }) { state.items.push(payload); },
      prepare({ vendor, name, price, image = "", description = "" }) {
        return { payload: { id: nanoid(), vendor, name, price: Number(price), image, description } };
      }
    },
    removeProduct(state, { payload:id }) {
      state.items = state.items.filter(p => p.id !== id);
    },
  }
});

export const { addProduct, removeProduct } = slice.actions;
export default slice.reducer;

// selectors
export const selectProducts = s => s.products.items;
export const selectByVendor = (vendorId) => createSelector([selectProducts], items => items.filter(p => p.vendor === vendorId));
export const selectFiltered = (q, min, max) => createSelector(
  [selectProducts],
  items => items.filter(p => {
    const okQ = !q || p.name.toLowerCase().includes(q.toLowerCase());
    const okMin = min==='' || p.price >= Number(min);
    const okMax = max==='' || p.price <= Number(max);
    return okQ && okMin && okMax;
  })
);
export const getById = id => createSelector([selectProducts], items => items.find(p=>p.id===id));
