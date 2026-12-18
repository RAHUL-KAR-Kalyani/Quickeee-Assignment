
import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
    name: "order",

    initialState: {
        currentOrder: null,
        orderHistory: [],
    },

    reducers: {
        placeOrder: (state, action) => {
            state.currentOrder = action.payload;
            state.orderHistory.unshift(action.payload);
        },

        clearCurrentOrder: (state) => {
            state.currentOrder = null;
        },
    },
});

export const {
    placeOrder,
    clearCurrentOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
