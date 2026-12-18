import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronRight, ShoppingBag, Tag, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { removeCoupon } from "../redux/couponSlice";
import { validateCoupon } from "../utils/couponValidator";

import CartItem from "../components/CartItem";
import PriceBreakdown from "../components/PriceBreakdown";

const Bag = () => {
    const items = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const appliedCouponCode = useSelector((state) => state.coupon.appliedCouponCode);

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    const couponResult = appliedCouponCode ? validateCoupon(appliedCouponCode, subtotal) : null;

    // empty bag
    if (items.length === 0) {
        return (
            <section className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center">

                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-50">
                    <ShoppingBag size={42} className="text-orange-500" />
                </div>

                <h1 className="mt-6 text-2xl font-extrabold text-gray-900">
                    Your bag is empty
                </h1>

                <p className="mt-2 max-w-sm text-sm text-gray-500">
                    Looks like you haven't added anything to your bag yet.
                    Discover something you'll love!
                </p>

                <Link to="/"
                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                    <ArrowLeft size={17} />
                    Continue Shopping
                </Link>

            </section>
        );
    }

    return (
        <section className="mx-auto max-w-7xl px-5 py-10">

            {/* heading */}
            <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
                    Your selections
                </p>

                <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
                    My Shopping Bag<span className="text-orange-500">.</span>
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    {items.reduce((total, item) => total + item.quantity, 0)} items in your bag
                </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                {/* fetch cart items */}
                <div className="space-y-4 lg:col-span-2">

                    {items.map((item) => (
                        <CartItem key={`${item.id}-${item.variant}`} item={item} />
                    ))}

                    <Link to="/"
                        className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-gray-600 transition hover:text-orange-500"
                    >
                        <ArrowLeft size={16} />
                        Continue Shopping
                    </Link>

                </div>

                {/* order detail */}
                <aside className="lg:sticky lg:top-24">

                    {appliedCouponCode && (
                        <div className="mb-4 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4">

                            <div className="flex items-center gap-3">
                                <Tag size={20} className="text-green-600" />

                                <div>
                                    <p className="text-sm font-bold text-green-700">
                                        {appliedCouponCode}
                                    </p>

                                    <p className="mt-1 text-xs text-green-600">
                                        {couponResult.valid
                                            ? `You saved ₹${couponResult.discount.toLocaleString("en-IN")}`
                                            : couponResult.error}
                                    </p>
                                </div>
                            </div>

                            <button type="button" onClick={() => dispatch(removeCoupon())} aria-label="Remove applied coupon"
                                className="rounded-lg p-2 text-gray-500 hover:bg-white hover:text-red-500"
                            >
                                <X size={18} />
                            </button>

                        </div>
                    )}

                    <PriceBreakdown items={items} />

                    <Link to="/coupons" className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition hover:border-orange-300">
                        <div>
                            <p className="text-sm font-semibold text-gray-900">
                                Apply Coupon
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                                Save more on your purchase
                            </p>
                        </div>

                        <span className="flex items-center justify-center align-middle text-sm font-bold text-orange-500">
                            View Offers <ChevronRight />
                        </span>
                    </Link>


                    <Link to="/checkout"
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
                    >
                        Proceed to Checkout
                        <ArrowRight size={17} />
                    </Link>

                </aside>
            </div>

        </section>
    );
};

export default Bag;
