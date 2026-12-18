import { useSelector } from "react-redux";
import { validateCoupon } from "../utils/couponValidator";

const formatCurrency = (amount) =>`₹${amount.toLocaleString("en-IN")}`;

const PriceBreakdown = ({ items }) => {
    const appliedCouponCode = useSelector((state) => state.coupon.appliedCouponCode);

    const totalMRP = items.reduce((total, item) => total + item.mrp * item.quantity,0);

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity,0);

    const productDiscount = totalMRP - subtotal;

    const couponResult = appliedCouponCode? validateCoupon(appliedCouponCode, subtotal): null;

    const couponDiscount = couponResult?.valid? couponResult.discount: 0;

    const deliveryFee = subtotal > 999 ? 0 : 49;

    const amountPayable =subtotal - couponDiscount + deliveryFee;

    const remainingForFreeDelivery = Math.max(0,1000 - subtotal);

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5">

            <h2 className="text-lg font-bold text-gray-900">
                Price Details
            </h2>

            {remainingForFreeDelivery > 0 ? (
                <div className="mt-4 rounded-xl bg-orange-50 p-3">
                    <p className="text-sm text-orange-700">
                        Add <strong>{formatCurrency(remainingForFreeDelivery)}</strong> more for free delivery!
                    </p>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-orange-100">
                        <div
                            className="h-full rounded-full bg-orange-500 transition-all"
                            style={{
                                width: `${Math.min((subtotal / 1000) * 100, 100)}%`,
                            }}
                        />
                    </div>
                </div>
            ) : (
                <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
                    You've unlocked free delivery!
                </div>
            )}

            <div className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between text-gray-600">
                    <span>Total MRP</span>
                    <span>{formatCurrency(totalMRP)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                    <span>Product Discount</span>
                    <span className="font-medium text-green-600">
                        -{formatCurrency(productDiscount)}
                    </span>
                </div>

                <div className="flex justify-between text-gray-600">
                    <span>Coupon Discount</span>
                    <span className="font-medium text-green-600">
                        -{formatCurrency(couponDiscount)}
                    </span>
                </div>

                {appliedCouponCode && !couponResult?.valid && (
                    <p className="text-xs text-red-500">
                        {couponResult?.error || "This coupon is no longer applicable."}
                    </p>
                )}

                <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>
                        {deliveryFee === 0 ? (
                            <span className="font-medium text-green-600">
                                FREE
                            </span>
                        ) : (
                            formatCurrency(deliveryFee)
                        )}
                    </span>
                </div>

            </div>

            <div className="my-5 border-t border-dashed border-gray-200" />

            <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">
                    Amount Payable
                </span>

                <span className="text-xl font-extrabold text-gray-900">
                    {formatCurrency(amountPayable)}
                </span>
            </div>

            <p className="mt-2 text-xs text-gray-400">
                Inclusive of all applicable taxes.
            </p>

        </div>
    );
};

export default PriceBreakdown;
