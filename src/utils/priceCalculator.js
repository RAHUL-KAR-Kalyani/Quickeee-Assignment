import { validateCoupon } from "./couponValidator";

export const calculatePrice = (items, couponCode = null) => {
    const totalMRP = items.reduce(
        (total, item) => total + item.mrp * item.quantity,
        0
    );

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const productDiscount = totalMRP - subtotal;

    const couponResult = couponCode
        ? validateCoupon(couponCode, subtotal)
        : null;

    const couponDiscount = couponResult?.valid
        ? couponResult.discount
        : 0;

    const deliveryFee = subtotal > 999 ? 0 : 49;

    const amountPayable =
        subtotal - couponDiscount + deliveryFee;

    return {
        totalMRP,
        subtotal,
        productDiscount,
        couponDiscount,
        deliveryFee,
        amountPayable,
    };
};
