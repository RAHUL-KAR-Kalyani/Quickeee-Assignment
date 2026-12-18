
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, TicketPercent } from "lucide-react";

import coupons from "../data/coupons";
import CouponCard from "../components/CouponCard";

import { applyCoupon } from "../redux/couponSlice";
import { validateCoupon } from "../utils/couponValidator";

const Coupons = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const items = useSelector((state) => state.cart.items);
    const appliedCouponCode = useSelector((state) => state.coupon.appliedCouponCode);

    const [couponCode, setCouponCode] = useState("");
    const [error, setError] = useState("");

    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    const checkCoupon = (code) => {
        const result = validateCoupon(code, subtotal);

        if (!result.valid) {
            setError(result.error);
            return;
        }

        dispatch(applyCoupon(result.coupon.code));
        setError("");
        navigate("/bag");
    };

    const availableCoupons = coupons.filter((coupon) => validateCoupon(coupon.code, subtotal).valid);

    const unavailableCoupons = coupons.filter((coupon) => !validateCoupon(coupon.code, subtotal).valid);

    if (items.length === 0) {
        return (
            <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
                <TicketPercent size={48} className="text-orange-500" />

                <h1 className="mt-5 text-2xl font-bold">
                    No offers to apply
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Add products to your bag to explore available coupons.
                </p>

                <Link to="/"
                    className="mt-6 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500"
                >
                    Start Shopping
                </Link>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-7xl px-5 py-10">

            {/* heading */}
            <div>
                <Link
                    to="/bag"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-orange-500"
                >
                    <ArrowLeft size={16} />
                    Back to Bag
                </Link>

                <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-orange-500">
                    Extra Savings
                </p>

                <h1 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    Coupons & Offers<span className="text-orange-500">.</span>
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Find the best deal for your shopping.
                </p>
            </div>

            {/* manual coupon */}
            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5">
                <h2 className="font-bold text-gray-900">
                    Have a coupon code?
                </h2>

                <form className="mt-4 flex flex-col gap-3 sm:flex-row"
                    onSubmit={(e) => {
                        e.preventDefault();
                        checkCoupon(couponCode);
                    }}
                >
                    <input type="text" value={couponCode} placeholder="Enter coupon code" aria-label="Enter coupon code" aria-invalid={Boolean(error)}
                        className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm uppercase outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        onChange={(e) => {
                            setCouponCode(e.target.value);
                            setError("");
                        }}
                    />

                    <button type="submit" className="rounded-xl bg-gray-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-500">
                        Apply Code
                    </button>
                </form>

                {error && (
                    <p role="alert" className="mt-3 text-sm font-medium text-red-500">
                        {error}
                    </p>
                )}

                {appliedCouponCode && (
                    <p className="mt-3 text-sm text-green-600">
                        Currently applied: {appliedCouponCode}
                    </p>
                )}
            </div>

            {/* Available Coupons */}
            <div className="mt-10">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">
                        Available Offers
                    </h2>

                    <span className="text-sm text-green-600">
                        {availableCoupons.length} available
                    </span>
                </div>

                {availableCoupons.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {availableCoupons.map((coupon) => (
                            <CouponCard key={coupon.id} coupon={coupon} available={true} onApply={() => checkCoupon(coupon.code)}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="rounded-xl bg-white p-6 text-center text-sm text-gray-500">
                        No coupons are available for your current order.
                    </p>
                )}
            </div>

            {/* unavailable coupon */}
            {unavailableCoupons.length > 0 && (
                <div className="mt-12">
                    <h2 className="mb-5 text-xl font-bold text-gray-900">
                        Unavailable Offers
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {unavailableCoupons.map((coupon) => {
                            const result = validateCoupon(coupon.code, subtotal);

                            return (
                                <CouponCard key={coupon.id} coupon={coupon} available={false} reason={result.error}
                                />
                            );
                        })}
                    </div>
                </div>
            )}

        </section>
    );
};

export default Coupons;
