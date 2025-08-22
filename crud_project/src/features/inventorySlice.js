import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = [
  { id: 1, name: "Laptop", qty: 5, cp: 40000, sp: 50000, sold: 0, profit: 0 },
  { id: 2, name: "Phone", qty: 10, cp: 12000, sp: 15000, sold: 0, profit: 0 },
];

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    addItem: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare({ name, qty, cp, sp }) {
        return {
          payload: {
            id: nanoid(),
            name,
            qty: qty,
            cp: cp,
            sp: sp,
            sold: 0,
            profit: 0,
          },
        };
      },
    },
    removeItem: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    updateItem: (state, action) => {
      const { id, name, qty, cp, sp } = action.payload;
      const item = state.find((i) => i.id === id);
      if (item) {
        item.name = name;
        item.qty = Number(qty);
        item.cp = Number(cp);
        item.sp = Number(sp);
      }
    },
    sellItem: (state, action) => {
      const { id, count } = action.payload; // count default 1 from UI
      const item = state.find((i) => i.id === id);
      const n = Number(count ?? 1);
      if (item && n > 0 && item.qty >= n) {
        item.qty -= n;
        item.sold += n;
        item.profit += (item.sp - item.cp) * n;
      }
    },
    resetStats: (state) => {
      state.forEach((i) => {
        i.sold = 0;
        i.profit = 0;
      });
    },
  },
});

export const { addItem, removeItem, updateItem, sellItem, resetStats } =
  inventorySlice.actions;
export default inventorySlice.reducer;
