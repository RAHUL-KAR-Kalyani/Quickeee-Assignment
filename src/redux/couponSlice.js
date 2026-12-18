import { createSlice } from "@reduxjs/toolkit";

const couponSlice = createSlice({
    name: "coupon",

    initialState: {
        appliedCouponCode: null,
    },

    reducers: {
        applyCoupon: (state, action) => {
            state.appliedCouponCode = action.payload;
        },

        removeCoupon: (state) => {
            state.appliedCouponCode = null;
        },
    },
});

export const {
    applyCoupon,
    removeCoupon,
} = couponSlice.actions;

export default couponSlice.reducer;
