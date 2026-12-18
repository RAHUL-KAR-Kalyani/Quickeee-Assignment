
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LockKeyhole, ArrowLeft } from "lucide-react";

import AddressForm from "../components/AddressForm";
import PaymentMethods from "../components/PaymentMethods";
import OrderSummary from "../components/OrderSummary";

import { placeOrder } from "../redux/orderSlice";
import { clearCart } from "../redux/cartSlice";
import { removeCoupon } from "../redux/couponSlice";

import { calculatePrice } from "../utils/priceCalculator";
import generateOrderId from "../utils/orderIdGenerator";

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const items = useSelector((state) => state.cart.items);

    const couponCode = useSelector((state) => state.coupon.appliedCouponCode);

    const [address, setAddress] = useState({
        name: "",
        phone: "",
        pincode: "",
        city: "",
        state: "",
        house: "",
        street: "",
    });

    const [payment, setPayment] = useState({
        method: "upi",
        upiId: "",
        cardNumber: "",
        cardName: "",
        expiry: "",
        cvv: "",
        bank: "",
    });

    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);

    const price = calculatePrice(items, couponCode);

    const validateCheckout = () => {
        const newErrors = {};

        if (!address.name.trim()) {
            newErrors.name = "Full name is required.";
        }

        if (!/^[6-9]\d{9}$/.test(address.phone)) {
            newErrors.phone = "Enter a valid mobile number.";
        }

        if (!/^\d{6}$/.test(address.pincode)) {
            newErrors.pincode = "Enter a valid PIN code.";
        }

        if (!address.city.trim() || !address.state.trim() || !address.house.trim() || !address.street.trim()) {
            newErrors.address = "Complete all delivery address fields.";
        }

        if (payment.method === "upi") {
            if (!/^[\w.-]+@[\w.-]+$/.test(payment.upiId.trim())) {
                newErrors.payment = "Enter a valid UPI ID.";
            }
        }

        if (payment.method === "card") {
            const cardNumber = payment.cardNumber.replace(/\s/g, "");

            if (!/^\d{16}$/.test(cardNumber)) {
                newErrors.payment = "Enter a valid 16-digit card number.";
            } else if (!/^[a-zA-Z ]{2,}$/.test(payment.cardName.trim())) {
                newErrors.payment = "Enter the cardholder name.";
            } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry)) {
                newErrors.payment = "Enter a valid expiry date.";
            } else if (!/^\d{3,4}$/.test(payment.cvv)) {
                newErrors.payment = "Enter a valid CVV.";
            }
        }

        if (payment.method === "netbanking" && !payment.bank) {
            newErrors.payment = "Please select a bank.";
        }

        if (payment.method === "cod" && price.amountPayable >= 5000) {
            newErrors.payment = "COD is available only below ₹5,000.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handlePlaceOrder = async () => {
        if (processing) return;

        if (items.length === 0) {
            navigate("/bag");
            return;
        }

        if (!validateCheckout()) {
            return;
        }

        setProcessing(true);

        try {
            // payment processing.
            await new Promise((resolve) =>
                setTimeout(resolve, 1800)
            );

            const order = {
                orderId: generateOrderId(),
                items: items.map((item) => ({ ...item })),
                address: { ...address },
                paymentMethod: payment.method,
                couponCode: couponCode,
                price: { ...price },
                status: payment.method === "cod" ? "Confirmed" : "Paid",
                createdAt: new Date().toISOString(),
            };

            dispatch(placeOrder(order));

            dispatch(clearCart());
            dispatch(removeCoupon());

            navigate("/success");
        } catch (error) {
            console.error("Order processing failed:", error);
            setErrors({
                payment: "Something went wrong. Please try again.",
            });
        } finally {
            setProcessing(false);
        }
    };

    if (items.length === 0) {
        return (
            <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-5 text-center">
                <h1 className="text-2xl font-bold text-gray-900">
                    Your bag is empty
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Add products before proceeding to checkout.
                </p>

                <Link to="/"
                    className="mt-6 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500"
                >
                    Continue Shopping
                </Link>
            </section>
        );
    }

    return (
        <section className="mx-auto max-w-7xl px-5 py-10">

            <Link to="/bag"
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-500"
            >
                <ArrowLeft size={16} />
                Back to Bag
            </Link>

            <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
                    Almost yours
                </p>

                <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
                    Checkout<span className="text-orange-500">.</span>
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Complete your details to place your order.
                </p>
            </div>

            <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                <div className="space-y-6 lg:col-span-2">

                    <AddressForm onAddressChange={setAddress} />

                    {errors.address && (
                        <p className="text-sm text-red-500">
                            {errors.address}
                        </p>
                    )}

                    <PaymentMethods amountPayable={price.amountPayable} onPaymentChange={setPayment} />

                    {errors.payment && (
                        <p role="alert" className="text-sm text-red-500">
                            {errors.payment}
                        </p>
                    )}

                    <button type="button" disabled={processing} onClick={handlePlaceOrder}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-4 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <LockKeyhole size={18} />

                        {processing ? "Processing Order..." : `Place Order · ₹${price.amountPayable.toLocaleString("en-IN")}`}
                    </button>

                    <p className="text-center text-xs text-gray-400">
                        This is a simulated checkout. No real payment will be charged.
                    </p>

                </div>

                <div className="lg:sticky lg:top-24">
                    <OrderSummary items={items} couponCode={couponCode} />
                </div>

            </div>
        </section>
    );
};

export default Checkout;
