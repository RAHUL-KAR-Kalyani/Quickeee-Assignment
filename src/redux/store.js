import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import couponReducer from "./couponSlice";
import orderReducer from "./orderSlice";

const loadState = (key, fallback) => {      // retrieve saved data from localStorage
    try {
        const savedState = localStorage.getItem(key);
        return savedState ? JSON.parse(savedState) : fallback;
    } catch {
        return fallback;
    }
};

const store = configureStore({
    reducer: {
        cart: cartReducer,
        coupon: couponReducer,
        order: orderReducer,
    },

    preloadedState: {       // loading saved data
        cart: loadState("quickeee-cart", { items: [] }),
        coupon: loadState("quickeee-coupon", { appliedCouponCode: null }),
        order: loadState("quickeee-order", {
            currentOrder: null,
            orderHistory: [],
        }),
    },
});

store.subscribe(() => {     // saving updated data
    try {
        const state = store.getState();

        localStorage.setItem("quickeee-cart", JSON.stringify(state.cart));

        localStorage.setItem("quickeee-coupon", JSON.stringify(state.coupon));

        localStorage.setItem("quickeee-order", JSON.stringify(state.order));

    } catch (error) {
        console.error("Unable to persist application data:", error);
    }
});

export default store;
