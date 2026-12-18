import coupons from "../data/coupons";

export const validateCoupon = (code, subtotal) => {
    const normalizedCode = code.trim().toUpperCase();

    if (!normalizedCode) {
        return {
            valid: false,
            error: "Please enter a coupon code.",
        };
    }

    const coupon = coupons.find(
        (item) => item.code === normalizedCode
    );

    if (!coupon) {
        return {
            valid: false,
            error: "Invalid coupon code. Please try another one.",
        };
    }

    const expiryDate = new Date(
        `${coupon.expiry}T23:59:59`
    );

    if (Date.now() > expiryDate.getTime()) {
        return {
            valid: false,
            error: "This coupon has expired.",
        };
    }

    if (subtotal < coupon.minOrder) {
        return {
            valid: false,
            error: `Add ₹${(coupon.minOrder - subtotal).toLocaleString("en-IN")} more to unlock this coupon.`,
        };
    }

    let discount = 0;

    if (coupon.type === "flat") {
        discount = coupon.value;
    } else if (coupon.type === "percentage") {
        discount = (subtotal * coupon.value) / 100;

        if (coupon.maxDiscount) {
            discount = Math.min(
                discount,
                coupon.maxDiscount
            );
        }
    }

    // discount less than subtotal.
    discount = Math.min(discount, subtotal);

    return { valid: true, coupon, discount };
};
