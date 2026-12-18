import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);

    const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

    const handleAddToBag = () => {
        dispatch(
            addToCart({
                product,
                variant: selectedVariant,
            })
        );
    };

    return (
        <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">

            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img src={product.image} alt={product.name} loading="lazy" decoding="async" fetchPriority="low" width="400" height="400"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                    {discount}% OFF
                </span>
            </div>

            {/* Product Details */}
            <div className="p-4">

                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {product.brand}
                </p>

                <h3 className="mt-1 truncate text-base font-semibold text-gray-900">
                    {product.name}
                </h3>

                {/* Price */}
                <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-900">
                        ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                        ₹{product.mrp.toLocaleString("en-IN")}
                    </span>
                </div>

                {/* Variant Selector */}
                <div className="mt-4">
                    <label htmlFor={`variant-${product.id}`} className="mb-2 block text-xs font-medium text-gray-600">
                        Select {product.variantType}
                    </label>

                    <select id={`variant-${product.id}`} value={selectedVariant} onChange={(e) => setSelectedVariant(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                    >
                        {product.variants.map((variant) => (
                            <option key={variant} value={variant}>
                                {variant}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Add to Bag */}
                <button type="button" onClick={handleAddToBag}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                >
                    <ShoppingBag size={17} />
                    Add to Bag
                </button>

            </div>
        </article>
    );
};

export default ProductCard;