import { Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearCurrentOrder } from "../redux/orderSlice";
import { CheckCircle2, Package, ShoppingBag, FileDown } from "lucide-react";
import { generateInvoice } from "../utils/generateInvoice";


const OrderSuccess = () => {
    const dispatch = useDispatch();

    const order = useSelector(
        (state) => state.order.currentOrder
    );

    if (!order) {
        return <Navigate to="/" replace />;
    }

    return (
        <section className="mx-auto max-w-3xl px-5 py-12">

            {/* success */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center sm:p-10">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
                    <CheckCircle2 size={45} className="text-green-500" />
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-green-600">
                    Order Confirmed
                </p>

                <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
                    Thank you for your order!
                </h1>

                <p className="mt-3 text-sm text-gray-500">
                    Your order has been placed successfully.
                </p>

                <div className="mt-6 rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">
                        Order ID
                    </p>

                    <p className="mt-1 font-bold tracking-wider text-gray-900">
                        {order.orderId}
                    </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <div className="text-left">
                        <p className="text-xs text-gray-500">
                            Amount Paid / Payable
                        </p>

                        <p className="mt-1 text-xl font-extrabold text-gray-900">
                            ₹{order.price.amountPayable.toLocaleString("en-IN")}
                        </p>
                    </div>

                    <span className="rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                        {order.status}
                    </span>
                </div>

            </div>

            {/* Order Details */}
            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">

                <h2 className="flex items-center gap-2 font-bold text-gray-900">
                    <Package size={19} />
                    Order Details
                </h2>

                <div className="mt-5 space-y-4">
                    {order.items.map((item) => (
                        <div key={`${item.id}-${item.variant}`} className="flex items-center gap-4">

                            <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg bg-gray-100 object-cover" />

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-gray-900">
                                    {item.name}
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    {item.variant} · Qty: {item.quantity}
                                </p>
                            </div>

                            <p className="text-sm font-bold text-gray-900">
                                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="my-5 border-t border-dashed border-gray-200" />

                <h3 className="text-sm font-bold text-gray-900">
                    Delivery Address
                </h3>

                <div className="mt-2 text-sm leading-6 text-gray-500">
                    <p className="font-semibold text-gray-800">
                        {order.address.name}
                    </p>

                    <p>
                        {order.address.house}, {order.address.street}
                    </p>

                    <p>
                        {order.address.city}, {order.address.state} - {order.address.pincode}
                    </p>

                    <p>Phone: {order.address.phone}</p>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-5 text-sm">
                    <div className="flex justify-between text-gray-600">
                        <span>Payment Method</span>

                        <span className="font-semibold capitalize text-gray-900">
                            {order.paymentMethod}
                        </span>
                    </div>

                    <div className="mt-3 flex justify-between text-gray-600">
                        <span>Order Date</span>

                        <span>
                            {new Date(order.createdAt).toLocaleDateString("en-IN")}
                        </span>
                    </div>
                </div>

            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => generateInvoice(order)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition-colors duration-150 hover:border-orange-500 hover:text-orange-500"
                >
                    <FileDown size={17} />
                    Download Invoice
                </button>

                <Link to="/" onClick={() => dispatch(clearCurrentOrder())}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                    <ShoppingBag size={17} />
                    Continue Shopping
                </Link>
            </div>

        </section>
    );
};

export default OrderSuccess;
