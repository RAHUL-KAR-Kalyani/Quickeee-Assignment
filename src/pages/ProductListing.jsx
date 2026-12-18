import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

const ProductListing = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sortBy, setSortBy] = useState("featured");

    const categories = [
        "All",
        "Footwear",
        "Bags",
        "Accessories",
        "Electronics",
    ];

    const filteredProducts = useMemo(() => {
        let result = [...products];

        // search feature
        if (search.trim()) {
            result = result.filter((product) => `${product.name} ${product.brand}`.toLowerCase().includes(search.toLowerCase().trim())
            );
        }

        // category
        if (category !== "All") {
            result = result.filter((product) => product.category === category);
        }

        // sorting
        switch (sortBy) {
            case "price-low":
                result.sort((a, b) => a.price - b.price);
                break;

            case "price-high":
                result.sort((a, b) => b.price - a.price);
                break;

            case "discount":
                result.sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
                break;

            default:
                break;
        }

        return result;
    }, [search, category, sortBy]);

    return (
        <section className="mx-auto max-w-7xl px-5 py-10">

            {/* Heading */}
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
                        Curated for you
                    </p>

                    <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Discover Products<span className="text-orange-500">.</span>
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Find something you'll love.
                    </p>
                </div>

                {/* Search */}
                <div className="relative w-full md:max-w-xs">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." aria-label="Search products"
                        className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                    />
                </div>
            </div>

            {/* Filters */}
            <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}
                            className={`rounded-full px-5 py-2 text-sm font-medium transition ${category === item
                                ? "bg-gray-900 text-white"
                                : "bg-white text-gray-600 hover:bg-gray-100"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Sort */}
                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={17} className="text-gray-500" />

                    <label htmlFor="sort" className="sr-only">
                        Sort products
                    </label>

                    <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                        className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                    >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="discount">Highest Discount</option>
                    </select>
                </div>
            </div>

            {/* Product Count */}
            <div className="mt-8 mb-5">
                <p className="text-sm text-gray-500">
                    Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> products
                </p>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                        No products found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Try changing your search or filters.
                    </p>

                    <button type="button" className="mt-5 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-500"
                        onClick={() => {
                            setSearch("");
                            setCategory("All");
                            setSortBy("featured");
                        }}
                    >
                        Clear Filters
                    </button>
                </div>
            )}
        </section>
    );
};

export default ProductListing;
