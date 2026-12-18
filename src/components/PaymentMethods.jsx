import { useState } from "react";
import { CreditCard, Smartphone, Building2, Banknote } from "lucide-react";

import banks from "../data/banks";

const PaymentMethods = ({ onPaymentChange, amountPayable }) => {
    const [method, setMethod] = useState("upi");

    const [details, setDetails] = useState({
        upiId: "",
        cardNumber: "",
        cardName: "",
        expiry: "",
        cvv: "",
        bank: "",
    });

    const methods = [
        { id: "upi", label: "UPI", icon: Smartphone },
        { id: "card", label: "Card", icon: CreditCard },
        { id: "netbanking", label: "Net Banking", icon: Building2 },
        { id: "cod", label: "Cash on Delivery", icon: Banknote },
    ];

    const handleMethodChange = (value) => {
        setMethod(value);
        onPaymentChange({ method: value, ...details });
    };

    const handleDetailChange = (e) => {
        const updatedDetails = { ...details, [e.target.name]: e.target.value };

        setDetails(updatedDetails);
        onPaymentChange({ method, ...updatedDetails, });
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">

            <h2 className="font-bold text-gray-900">
                Payment Method
            </h2>

            <p className="mt-1 text-xs text-gray-500">
                Choose how you'd like to pay.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
                {methods.map((item) => {
                    const Icon = item.icon;
                    const disabled = item.id === "cod" && amountPayable >= 5000;

                    return (
                        <button key={item.id} type="button" disabled={disabled} onClick={() => handleMethodChange(item.id)}
                            className={`flex items-center gap-2 rounded-xl border p-3 text-left text-sm font-semibold transition ${method === item.id
                                ? "border-orange-500 bg-orange-50 text-orange-600"
                                : "border-gray-200 text-gray-600 hover:border-gray-300"
                                } ${disabled
                                    ? "cursor-not-allowed opacity-40"
                                    : ""
                                }`}
                        >
                            <Icon size={19} />
                            {item.label}
                        </button>
                    );
                })}
            </div>

            {/* upi */}
            {method === "upi" && (
                <div className="mt-6">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        UPI ID
                    </label>

                    <input name="upiId" value={details.upiId} onChange={handleDetailChange} placeholder="example@upi"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                    />

                    <p className="mt-2 text-xs text-gray-400">
                        Demo payment only. No real UPI transaction will occur.
                    </p>
                </div>
            )}

            {/* card */}
            {method === "card" && (
                <div className="mt-6 space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Cardholder Name
                        </label>

                        <input name="cardName" value={details.cardName} onChange={handleDetailChange} placeholder="Name on card"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Card Number
                        </label>

                        <input name="cardNumber" value={details.cardNumber} onChange={handleDetailChange} placeholder="1234 5678 9012 3456" inputMode="numeric" maxLength={19}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Expiry (MM/YY)
                            </label>

                            <input name="expiry" value={details.expiry} onChange={handleDetailChange} placeholder="MM/YY" maxLength={5}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                CVV
                            </label>

                            <input name="cvv" type="password" value={details.cvv} onChange={handleDetailChange} placeholder="CVV" inputMode="numeric" maxLength={4}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* net bank */}
            {method === "netbanking" && (
                <div className="mt-6">
                    <label className="mb-2 block text-sm font-medium">
                        Select Your Bank
                    </label>

                    <select name="bank" value={details.bank} onChange={handleDetailChange}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-500"
                    >
                        <option value="">Choose a bank</option>

                        {banks.map((bank) => (
                            <option key={bank.id} value={bank.id}>
                                {bank.name}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* cod */}
            {method === "cod" && (
                <div className="mt-6 rounded-xl bg-green-50 p-4">
                    <p className="text-sm font-semibold text-green-700">
                        Cash on Delivery selected.
                    </p>

                    <p className="mt-1 text-xs text-green-600">
                        Pay when your order arrives.
                    </p>
                </div>
            )}

            {amountPayable >= 5000 && method === "cod" && (
                <p className="mt-3 text-xs text-red-500">
                    COD is available only for orders below ₹5,000.
                </p>
            )}

        </div>
    );
};

export default PaymentMethods;
