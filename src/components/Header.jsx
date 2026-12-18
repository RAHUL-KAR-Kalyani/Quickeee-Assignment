
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useSelector } from "react-redux";

const Header = () => {
    const cartCount = useSelector((state) => state.cart.items.reduce((total, item) => total + item.quantity, 0));       // product count

    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">

                <Link to="/" className="shrink-0 text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
                    Quickeee
                </Link>

                <nav className="flex items-center gap-3 text-xs font-medium text-gray-600 sm:gap-6 sm:text-sm">
                    <Link to="/" className="whitespace-nowrap transition-colors duration-150 hover:text-orange-500" >
                        Shop
                    </Link>

                    <Link to="/bag" className="whitespace-nowrap transition-colors duration-150 hover:text-orange-500">
                        My Bag
                    </Link>
                </nav>

                <Link to="/bag" aria-label={`Shopping bag with ${cartCount} items`}
                    className="relative shrink-0 rounded-full bg-gray-100 p-2.5 transition-colors duration-150 hover:bg-orange-50 sm:p-3"
                >
                    <ShoppingBag size={20} className="text-gray-800" />

                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-semibold text-white">
                        {cartCount}
                    </span>
                </Link>

            </div>
        </header>
    );
};

export default Header;
