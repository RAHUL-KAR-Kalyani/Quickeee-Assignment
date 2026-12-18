import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",

    initialState: {
        items: [],
    },

    reducers: {
        addToCart: (state, action) => {     // add to cart
            const { product, variant } = action.payload;
            const existingItem = state.items.find((item) => item.id === product.id && item.variant === variant);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...product, variant, quantity: 1 });
            }
        },

        updateQuantity: (state, action) => {     // updte cart
            const { id, variant, quantity } = action.payload;

            const item = state.items.find((item) => item.id === id && item.variant === variant);
            if (!item) return;

            if (quantity <= 0) {
                state.items = state.items.filter((item) => !(item.id === id && item.variant === variant));
            } else {
                item.quantity = quantity;
            }
        },

        removeFromCart: (state, action) => {     // delete from cart
            const { id, variant } = action.payload;

            state.items = state.items.filter((item) => !(item.id === id && item.variant === variant));
        },

        updateCartVariant: (state, action) => {     // add to cart
            const { id, oldVariant, newVariant } = action.payload;

            const item = state.items.find((item) => item.id === id && item.variant === oldVariant);
            if (!item || oldVariant === newVariant) return;

            const existingItem = state.items.find((item) => item.id === id && item.variant === newVariant);

            if (existingItem) {
                existingItem.quantity += item.quantity;
                state.items = state.items.filter((cartItem) => !(cartItem.id === id && cartItem.variant === oldVariant));
            } else {
                item.variant = newVariant;
            }
        },

        clearCart: (state) => {     // clearing cart
            state.items = [];
        },
    },
});

export const { addToCart, updateQuantity, removeFromCart, updateCartVariant, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
