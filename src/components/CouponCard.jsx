import { Check, Copy, TicketPercent } from "lucide-react";

const CouponCard = ({ coupon, available, reason, onApply }) => {
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(coupon.code);
        } catch {
            // Clipboard access may be unavailable in some browsers.
        }
    };

    return (
        <article className={`rounded-2xl border bg-white p-5 transition ${available ? "border-gray-200 hover:border-orange-300" : "border-gray-100 opacity-70"}`}>
            <div className="flex items-start justify-between gap-3">

                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                        <TicketPercent size={22} />
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-900">
                            {coupon.title}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                            {coupon.description}
                        </p>
                    </div>
                </div>

                {available && (
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        Available
                    </span>
                )}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3">
                <span className="font-bold tracking-wider text-gray-900">
                    {coupon.code}
                </span>

                <button type="button" onClick={handleCopy} aria-label={`Copy coupon ${coupon.code}`} className="text-gray-500 transition hover:text-orange-500">
                    <Copy size={17} />
                </button>
            </div>

            <div className="mt-4 space-y-1 text-xs text-gray-500">
                <p>
                    Minimum order: ₹{coupon.minOrder.toLocaleString("en-IN")}
                </p>

                <p>
                    Expires: {new Date(`${coupon.expiry}T00:00:00`).toLocaleDateString("en-IN")}
                </p>

                {coupon.type === "percentage" && (
                    <p>
                        Maximum discount: ₹{coupon.maxDiscount.toLocaleString("en-IN")}
                    </p>
                )}
            </div>

            {!available && reason && (
                <p className="mt-3 text-xs font-medium text-orange-600">
                    {reason}
                </p>
            )}

            <button type="button" disabled={!available} onClick={onApply}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${available
                        ? "bg-gray-900 text-white hover:bg-orange-500"
                        : "cursor-not-allowed bg-gray-100 text-gray-400"
                    }`}
            >
                {available ? (
                    <>
                        <Check size={16} />
                        Apply Coupon
                    </>
                ) : (
                    "Not Applicable"
                )}
            </button>
        </article>
    );
};

export default CouponCard;
