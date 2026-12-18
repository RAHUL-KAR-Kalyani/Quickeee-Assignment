import { Routes, Route } from "react-router-dom";
import ProductListing from "../pages/ProductListing";
import Bag from "../pages/Bag";
import Coupons from "../pages/Coupons";
import Checkout from "../pages/Checkout";
import OrderSuccess from "../pages/OrderSuccess";

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<ProductListing />} />

            <Route path="/bag" element={<Bag />} />

            <Route path="/coupons" element={<Coupons />} />

            <Route path="/checkout" element={<Checkout />} />

            <Route path="/success" element={<OrderSuccess />} />

            <Route path="/checkout" element={<Checkout />} />

            <Route path="/success" element={<OrderSuccess />} />

        </Routes>
    );
};

export default AppRouter;
