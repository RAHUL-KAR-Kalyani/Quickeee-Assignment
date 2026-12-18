import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { updateQuantity, removeFromCart, updateCartVariant } from "../redux/cartSlice";

const CartItem = ({ item }) => {
    const dispatch = useDispatch();

    const handleQuantityChange = (quantity) => {
        dispatch(
            updateQuantity({
                id: item.id,
                variant: item.variant,
                quantity,
            })
        );
    };

    const handleVariantChange = (newVariant) => {
        dispatch(
            updateCartVariant({
                id: item.id,
                oldVariant: item.variant,
                newVariant,
            })
        );
    };

    return (
        <article className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row">

            {/* product img */}
            <img
                src={item.image}
                alt={item.name}
                className="h-32 w-full rounded-xl bg-gray-100 object-cover sm:w-32"
            />

            {/* product info */}
            <div className="flex flex-1 flex-col justify-between gap-4">

                <div>
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                {item.brand}
                            </p>

                            <h3 className="mt-1 font-bold text-gray-900">
                                {item.name}
                            </h3>
                        </div>

                        <button type="button" aria-label={`Remove ${item.name} ${item.variant}`} className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                            onClick={() =>
                                dispatch(
                                    removeFromCart({
                                        id: item.id,
                                        variant: item.variant,
                                    })
                                )
                            }
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>

                    {/* Variant */}
                    <div className="mt-3 flex items-center gap-2">
                        <label htmlFor={`cart-variant-${item.id}-${item.variant}`} className="text-xs text-gray-500">
                            {item.variantType}:
                        </label>

                        <select id={`cart-variant-${item.id}-${item.variant}`} value={item.variant}
                            className="rounded-lg border border-gray-200 px-2 py-1 text-xs outline-none focus:border-orange-500"
                            onChange={(e) =>
                                handleVariantChange(e.target.value)
                            }
                        >
                            {item.variants.map((variant) => (
                                <option key={variant} value={variant}>
                                    {variant}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">

                    {/* Quantity Stepper */}
                    <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-1">
                        <button type="button" aria-label="Decrease quantity" className="rounded-md p-1.5 hover:bg-gray-100"
                            onClick={() =>
                                handleQuantityChange(item.quantity - 1)
                            }
                        >
                            <Minus size={15} />
                        </button>

                        <span className="min-w-5 text-center text-sm font-semibold">
                            {item.quantity}
                        </span>

                        <button type="button" aria-label="Increase quantity" className="rounded-md p-1.5 hover:bg-gray-100"
                            onClick={() =>
                                handleQuantityChange(item.quantity + 1)
                            }
                        >
                            <Plus size={15} />
                        </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                        <p className="font-bold text-gray-900">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>

                        <p className="text-xs text-gray-400 line-through">
                            ₹{(item.mrp * item.quantity).toLocaleString("en-IN")}
                        </p>
                    </div>

                </div>
            </div>
        </article>
    );
};

export default CartItem;
