import { calculatePrice } from "../utils/priceCalculator";

const OrderSummary = ({ items, couponCode }) => {
    const price = calculatePrice(items, couponCode);

    return (
        <aside className="rounded-2xl border border-gray-200 bg-white p-5">

            <h2 className="text-lg font-bold text-gray-900">
                Order Summary
            </h2>

            <div className="mt-5 max-h-64 space-y-4 overflow-y-auto">
                {items.map((item) => (
                    <div key={`${item.id}-${item.variant}`} className="flex gap-3">

                        <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg bg-gray-100 object-cover" />

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-gray-900">
                                {item.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                                {item.variant} · Qty: {item.quantity}
                            </p>

                            <p className="mt-1 text-sm font-bold">
                                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="my-5 border-t border-dashed border-gray-200" />

            <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                    <span>Total MRP</span>
                    <span>₹{price.totalMRP.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                    <span>Product Discount</span>
                    <span className="text-green-600">
                        -₹{price.productDiscount.toLocaleString("en-IN")}
                    </span>
                </div>

                <div className="flex justify-between text-gray-600">
                    <span>Coupon Discount</span>
                    <span className="text-green-600">
                        -₹{price.couponDiscount.toLocaleString("en-IN")}
                    </span>
                </div>

                <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>
                        {price.deliveryFee === 0 ? "FREE" : `₹${price.deliveryFee}`}
                    </span>
                </div>
            </div>

            <div className="my-5 border-t border-dashed border-gray-200" />

            <div className="flex justify-between">
                <span className="font-bold text-gray-900">
                    Amount Payable
                </span>

                <span className="text-xl font-extrabold text-gray-900">
                    ₹{price.amountPayable.toLocaleString("en-IN")}
                </span>
            </div>

        </aside>
    );
};

export default OrderSummary;
